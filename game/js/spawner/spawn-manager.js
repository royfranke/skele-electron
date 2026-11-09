import SPAWNER from "../config/atlas/spawners.js";
import ITEMS from "../config/atlas/items.js";
import { CHUNK_SIZE } from "../world/chunk.js";
import SpawnRegistry from "./spawn-registry.js";

/* Spawner Manager Class */

export default class SpawnerManager {
  constructor({ spawners = SPAWNER, items = ITEMS, random = Math.random } = {}) {
    this.spawners = spawners;
    this.items = items;
    this.random = random;
    this.registry = new SpawnRegistry(spawners);
    this.validateConfiguration();
  }

  validateConfiguration() {
    for (const [type, config] of Object.entries(this.spawners)) {
      if (
        !Number.isFinite(config.nightlyChance) ||
        config.nightlyChance < 0 ||
        config.nightlyChance > 1 ||
        !Number.isInteger(config.attemptsPerNight) ||
        config.attemptsPerNight < 0
      ) {
        throw new Error(`Invalid spawn frequency: ${type}`);
      }
      for (const limit of [config.maxOccupiedTiles, config.maxTotalQuantity]) {
        if (limit != null && (!Number.isInteger(limit) || limit < 0)) {
          throw new Error(`Invalid spawn population limit: ${type}`);
        }
      }
      if (!Array.isArray(config.items) || config.items.length === 0) {
        throw new Error(`Missing spawn items: ${type}`);
      }
      for (const entry of config.items) {
        const item = this.items[entry.item];
        if (
          !item ||
          !Number.isInteger(item.stack) ||
          item.stack < 0 ||
          !Number.isFinite(entry.weight) ||
          entry.weight <= 0
        ) {
          throw new Error(`Invalid spawn item: ${type}/${entry.item}`);
        }
        if (
          entry.days != null &&
          (!Array.isArray(entry.days) ||
            entry.days.length !== 2 ||
            !entry.days.every((day) => Number.isInteger(day) && day >= 0) ||
            entry.days[0] > entry.days[1])
        ) {
          throw new Error(`Invalid spawn day window: ${type}/${entry.item}`);
        }
      }
    }
  }

  registerPatch(patch) {
    return this.registry.registerPatch(patch);
  }

  createPatch(id, type, tiles, lastProcessedDay = null) {
    return this.registry.createPatch(id, type, tiles, lastProcessedDay);
  }

  createAndRegisterPatch(id, type, tiles, lastProcessedDay = null) {
    const patch = this.createPatch(id, type, tiles, lastProcessedDay);
    return this.registerPatch(patch);
  }

  removePatch(id) {
    return this.registry.removePatch(id);
  }

  getPatch(id) {
    return this.registry.getPatch(id);
  }

  getPatches() {
    return this.registry.getAllPatches();
  }

  toSaveData() {
    return this.registry.toSaveData();
  }

  fromSaveData(data) {
    this.registry.fromSaveData(data);
  }

  chooseItem(entries) {
    const totalWeight = entries.reduce((total, entry) => total + entry.weight, 0);
    let roll = this.random() * totalWeight;
    for (const entry of entries) {
      roll -= entry.weight;
      if (roll < 0) return entry;
    }
    return entries[entries.length - 1];
  }

  processNight(chunks, incomingDay) {
    if (!Array.isArray(chunks) || !Number.isInteger(incomingDay) || incomingDay < 0) {
      throw new Error("processNight needs an array of chunks and a nonnegative integer game day.");
    }
    const chunksByKey = new Map(chunks.map((chunk) => [`${chunk.chunkX}_${chunk.chunkY}`, chunk]));
    const patches = this.registry
      .getAllPatches()
      .filter((patch) => patch.lastProcessedDay === null || patch.lastProcessedDay < incomingDay);
    const locationsByPatch = new Map();
    for (const patch of patches) {
      const locations = patch.tiles.map((tile) => {
        const chunkX = Math.floor(tile.x / CHUNK_SIZE);
        const chunkY = Math.floor(tile.y / CHUNK_SIZE);
        const chunk = chunksByKey.get(`${chunkX}_${chunkY}`);
        if (
          !chunk ||
          !Array.isArray(chunk.entities) ||
          chunk.collision?.length !== CHUNK_SIZE * CHUNK_SIZE
        ) {
          throw new Error(
            `Missing or invalid chunk for spawn patch ${patch.id}: ${chunkX}_${chunkY}`
          );
        }
        return { chunk, localX: tile.x % CHUNK_SIZE, localY: tile.y % CHUNK_SIZE };
      });
      locationsByPatch.set(patch.id, locations);
    }
    const changedChunks = new Set();
    let spawnedQuantity = 0;
    let attempts = 0;
    for (const patch of patches) {
      const config = this.spawners[patch.type];
      const entries = config.items.filter(
        (entry) =>
          entry.days == null || (incomingDay >= entry.days[0] && incomingDay <= entry.days[1])
      );
      if (this.random() < config.nightlyChance && entries.length > 0) {
        const locations = locationsByPatch.get(patch.id);
        for (let attempt = 0; attempt < config.attemptsPerNight; attempt++) {
          const occupied = locations.map((location) => ({
            ...location,
            item: location.chunk.entities.find(
              (entity) =>
                entity.kind === "item" &&
                entity.localX === location.localX &&
                entity.localY === location.localY
            ),
          }));
          const occupiedTiles = occupied.filter((location) => location.item).length;
          const totalQuantity = occupied.reduce(
            (total, location) => total + (location.item ? location.item.stack ?? 1 : 0),
            0
          );
          if (config.maxTotalQuantity != null && totalQuantity >= config.maxTotalQuantity) break;
          attempts += 1;
          const entry = this.chooseItem(entries);
          const candidates = occupied.filter((location) => {
            if (location.chunk.collision[location.localY * CHUNK_SIZE + location.localX] !== 0)
              return false;
            if (location.item) {
              const stackLimit = Math.max(1, this.items[entry.item].stack);
              return location.item.slug === entry.item && (location.item.stack ?? 1) < stackLimit;
            }
            return config.maxOccupiedTiles == null || occupiedTiles < config.maxOccupiedTiles;
          });
          if (candidates.length === 0) continue;
          const locationIndex = Math.min(
            candidates.length - 1,
            Math.floor(this.random() * candidates.length)
          );
          const location = candidates[locationIndex];
          if (location.item) {
            location.item.stack = (location.item.stack ?? 1) + 1;
          } else {
            location.chunk.entities.push({
              kind: "item",
              slug: entry.item,
              localX: location.localX,
              localY: location.localY,
              stack: 1,
              params: {},
              items: [],
            });
          }
          location.chunk.dirty = true;
          changedChunks.add(location.chunk);
          spawnedQuantity += 1;
        }
      }
      patch.lastProcessedDay = incomingDay;
    }
    return {
      processedPatches: patches.length,
      attempts,
      spawnedQuantity,
      changedChunks: [...changedChunks],
    };
  }
}
