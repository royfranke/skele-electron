export default class SpawnRegistry {
  constructor(spawners) {
    this.spawners = spawners;
    this.registry = new Map();
  }

  normalizePatch({ id, type, tiles, lastProcessedDay = null }) {
    if (typeof id !== "string" || id.trim() === "" || !Object.hasOwn(this.spawners, type)) {
      throw new Error("A spawn patch needs a nonempty ID and a known spawn type.");
    }
    if (!Array.isArray(tiles) || tiles.length === 0) {
      throw new Error("A spawn patch needs candidate tiles.");
    }
    if (
      lastProcessedDay !== null &&
      (!Number.isInteger(lastProcessedDay) || lastProcessedDay < 0)
    ) {
      throw new Error("Invalid last processed spawn day.");
    }
    const uniqueTiles = new Map();
    for (const tile of tiles) {
      if (!Number.isInteger(tile?.x) || !Number.isInteger(tile?.y) || tile.x < 0 || tile.y < 0) {
        throw new Error("Spawn tiles must have nonnegative integer coordinates.");
      }
      uniqueTiles.set(`${tile.x}_${tile.y}`, { x: tile.x, y: tile.y });
    }
    return { id, type, tiles: [...uniqueTiles.values()], lastProcessedDay };
  }

  createPatch(id, type, tiles, lastProcessedDay = null) {
    return this.normalizePatch({ id, type, tiles, lastProcessedDay });
  }

  registerPatch(patch) {
    const normalized = this.normalizePatch(patch);
    if (this.registry.has(normalized.id)) {
      throw new Error(`Spawn patch already registered: ${normalized.id}`);
    }
    this.registry.set(normalized.id, normalized);
    return normalized;
  }

  getPatch(id) {
    return this.registry.get(id) ?? null;
  }

  getAllPatches() {
    return [...this.registry.values()];
  }

  removePatch(id) {
    return this.registry.delete(id);
  }

  toSaveData() {
    return {
      patches: Object.fromEntries(
        this.getAllPatches().map((patch) => [
          patch.id,
          {
            type: patch.type,
            tiles: patch.tiles.map((tile) => ({ ...tile })),
            lastProcessedDay: patch.lastProcessedDay,
          },
        ])
      ),
    };
  }

  fromSaveData(data = {}) {
    const restored = new Map(this.registry);
    for (const [id, patch] of Object.entries(data.patches ?? {})) {
      const normalized = this.normalizePatch({ ...patch, id });
      restored.set(id, normalized);
    }
    this.registry = restored;
  }
}
