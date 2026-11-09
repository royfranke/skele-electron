import AppManager from "../app/app-manager.js";
import GameManager from "../game/game-manager.js";
import InteriorManager from "../interior/interior-manager.js";
import PlayerManager from "../player/player-manager.js";
import TutorialManager from "../tutorial/tutorial-manager.js";
import NpcManager from "../npc/npc-manager.js";
import WorldDataLoader from "../world/world-data-loader.js";
import MAP_CONFIG from "../config/map.js";
import { CHUNK_SIZE } from "../world/chunk.js";

/**
 * Interior
 */
export default class InteriorScene extends Phaser.Scene {
    constructor() {
        super("Interior Scene");
        this.verbose = true;
    }

    init (data) {
        this.locale = 'interior';
        this.slot = data.slot;
        this.room_id = data.slot.POSITION.ROOM;
        
    }

    async create() {
        this.place = 'interior';
        this.app = new AppManager(this,'GAME');
        this.manager = new GameManager(this);
        this.manager.initializeGame();
        this.events.on(Phaser.Scenes.Events.WAKE, function ()
        {
            this.manager.wake();
            
        }, this);
        this.interior = new InteriorManager(this);
        this.player = new PlayerManager(this);
        this.npcs = new NpcManager(this);

        this.interior.create();
        this.player.create();
          if (this.manager?.npcSchedule && typeof this.manager.npcSchedule.hydratePortalIndexFromDisk === 'function') {
            await this.manager.npcSchedule.hydratePortalIndexFromDisk();
          }
          //// Load the save before first NPC projection so scheduler state is authoritative.
          this.app.initializeRoomSave();
          this.npcs.create();
          this.manager.hud.pocket.setPocketsFromSave();
          if (this.slot.TUTORIAL < 30) {
            this.tutorial = new TutorialManager(this);
            this.tutorial.stepTutorial(this.slot.TUTORIAL);
          }
    }

    update() {
        this.app.update();
        this.manager.update();
        this.player.update();
        this.npcs.update();
        this.interior.update();
    }

    async portalTo(portal) {
        const traceRecordBefore = this.manager?.npcSchedule?.getRecord?.('AUNTIE');
        if (traceRecordBefore) {
            this.manager?.npcSchedule?._traceRecord?.('scene:interior.portalTo:beforeFlush', traceRecordBefore, {
                ruleId: traceRecordBefore.activePlan?.ruleId ?? null,
            });
        }
        if (this.npcs?.projector && typeof this.npcs.projector.updateAll === 'function') {
            this.npcs.projector.updateAll();
        }
        const traceRecordAfter = this.manager?.npcSchedule?.getRecord?.('AUNTIE');
        if (traceRecordAfter) {
            this.manager?.npcSchedule?._traceRecord?.('scene:interior.portalTo:afterFlush', traceRecordAfter, {
                ruleId: traceRecordAfter.activePlan?.ruleId ?? null,
            });
        }
        this.slot = this.app.softSaveGameData();
        const saved = this.slot?.NPCS?.AUNTIE ?? null;
        if (saved) {
            this.manager?.npcSchedule?._traceRecord?.('scene:interior.portalTo:savedNPC', traceRecordAfter ?? traceRecordBefore, {
                savedScene: saved.scene ?? null,
                savedRoomId: saved.roomId ?? null,
                savedWorldX: saved.worldX ?? null,
                savedWorldY: saved.worldY ?? null,
                savedLegIndex: saved.currentLegIndex ?? null,
                savedRuleId: saved.activePlanRuleId ?? null,
            });
        }
        if (this.verbose) console.log(this.slot);
        const previousReturn = this.slot?.POSITION?.RETURN;
        const resolvedReturn = portal?.return ?? previousReturn ?? null;
        const toExterior = String(portal?.room_id) === '-1';
        const indexedExit = toExterior
            ? await this.resolveExteriorCoordsFromPortalIndex(portal)
            : null;

        if (toExterior && indexedExit?.portalId != null) {
            this.slot.POSITION.PORTAL_ID = indexedExit.portalId;
        }

        if (toExterior && indexedExit != null) {
            this.slot.POSITION.X = indexedExit.x;
            this.slot.POSITION.Y = indexedExit.y;
            if (portal.address != undefined) {
                this.slot.POSITION.ADDRESS = portal.address;
            }
        }
        else if (portal.address != undefined) {
            this.slot.POSITION.ADDRESS = portal.address;
            if (portal.x != undefined && portal.y != undefined) {
                this.slot.POSITION.X = portal.x;
                this.slot.POSITION.Y = portal.y;
            }
        }
        else {
            if (portal.x != undefined && portal.y != undefined) {
                this.slot.POSITION.X = portal.x;
                this.slot.POSITION.Y = portal.y;
            }
        }
        this.slot.POSITION.FACING = portal.facing ?? indexedExit?.facing ?? resolvedReturn?.FACING ?? this.slot.POSITION.FACING;
        this.slot.POSITION.ROOM = portal.room_id;
        this.slot.POSITION.RETURN = resolvedReturn;
        if (this.tutorial != undefined) {
            this.slot.TUTORIAL = this.tutorial.tutorial_step;
        }

        if (this.manager?.npcSchedule && typeof this.manager.npcSchedule.markFollowersForSceneTransition === 'function') {
            const targetScene = String(this.slot.POSITION.ROOM) === '-1' ? 'exterior' : 'interior';
            const targetRoomId = targetScene === 'interior' ? this.slot.POSITION.ROOM : null;
            this.manager.npcSchedule.markFollowersForSceneTransition(
                targetScene,
                targetRoomId,
                this.slot.POSITION.X,
                this.slot.POSITION.Y,
            );
            if (typeof this.manager.npcSchedule.toSaveData === 'function') {
                this.slot.NPCS = this.manager.npcSchedule.toSaveData();
            }
        }

        if (portal.room_id == '-1') {
            this.scene.stop('Interior Scene');
            this.scene.start('Game Scene',{slot: this.slot});
        }
        else {
            this.scene.stop('Interior Scene');
            this.scene.start('Interior Scene', {slot: this.slot});
        }
        
    }

    getActiveSaveSlot () {
        const slot = this.slot?.SAVE?.SLOT;
        const parsed = Number.isInteger(slot) ? slot : parseInt(slot, 10);
        return Number.isInteger(parsed) && parsed >= 0 ? parsed : null;
    }

    normalizeAddressKey (address) {
        if (!address) {
            return null;
        }

        const dir = String(address.dir ?? '').trim().toUpperCase();
        const number = String(address.number ?? '').trim();
        const street = String(address.street ?? '').trim().toUpperCase();
        if (dir === '' || number === '' || street === '') {
            return null;
        }

        return `${dir}|${number}|${street}`;
    }

    async resolveExteriorCoordsFromPortalIndex (portal) {
        try {
            const slot = this.getActiveSaveSlot();
            if (slot == null) {
                return null;
            }

            if (this.portalIndexLoader == undefined) {
                this.portalIndexLoader = new WorldDataLoader('/assets/chunks/', { slot });
            }

            const index = await this.portalIndexLoader.loadPortalIndex();
            const portals = Array.isArray(index?.portals) ? index.portals : [];
            if (portals.length === 0) {
                return null;
            }

            const portalId = portal?.portalId ?? null;
            if (portalId != null) {
                const byId = portals.find(entry => entry?.portalId === portalId);
                if (byId?.x != null && byId?.y != null) {
                    return {
                        x: byId?.return?.X ?? byId.x,
                        y: byId?.return?.Y ?? byId.y,
                        facing: byId?.return?.FACING ?? byId?.facing ?? null,
                        portalId: byId?.portalId ?? portalId,
                    };
                }
            }

            const addressKey = this.normalizeAddressKey(portal?.address ?? this.slot?.POSITION?.ADDRESS ?? null);
            if (addressKey != null) {
                const byAddress = portals.find(entry => this.normalizeAddressKey(entry?.address) === addressKey);
                if (byAddress?.x != null && byAddress?.y != null) {
                    return {
                        x: byAddress?.return?.X ?? byAddress.x,
                        y: byAddress?.return?.Y ?? byAddress.y,
                        facing: byAddress?.return?.FACING ?? byAddress?.facing ?? null,
                        portalId: byAddress?.portalId ?? null,
                    };
                }
            }

            const savedPortalId = this.slot?.POSITION?.PORTAL_ID ?? null;
            if (savedPortalId != null) {
                const bySavedId = portals.find(entry => entry?.portalId === savedPortalId);
                if (bySavedId?.x != null && bySavedId?.y != null) {
                    return {
                        x: bySavedId?.return?.X ?? bySavedId.x,
                        y: bySavedId?.return?.Y ?? bySavedId.y,
                        facing: bySavedId?.return?.FACING ?? bySavedId?.facing ?? null,
                        portalId: bySavedId?.portalId ?? savedPortalId,
                    };
                }
            }

            const roomId = portal?.room_id;
            if (roomId != undefined && roomId != null) {
                const byRoom = portals.find(entry => String(entry?.room_id) === String(roomId));
                if (byRoom?.x != null && byRoom?.y != null) {
                    return {
                        x: byRoom?.return?.X ?? byRoom.x,
                        y: byRoom?.return?.Y ?? byRoom.y,
                        facing: byRoom?.return?.FACING ?? byRoom?.facing ?? null,
                        portalId: byRoom?.portalId ?? null,
                    };
                }
            }

            // For interior->exterior exits, portal payload often has room_id = -1.
            // Use the current interior room id as the exterior index key.
            const currentInteriorRoomId = this.room_id;
            if (currentInteriorRoomId != undefined && currentInteriorRoomId != null) {
                const byCurrentRoom = portals.find(entry => String(entry?.room_id) === String(currentInteriorRoomId));
                if (byCurrentRoom?.x != null && byCurrentRoom?.y != null) {
                    return {
                        x: byCurrentRoom?.return?.X ?? byCurrentRoom.x,
                        y: byCurrentRoom?.return?.Y ?? byCurrentRoom.y,
                        facing: byCurrentRoom?.return?.FACING ?? byCurrentRoom?.facing ?? null,
                        portalId: byCurrentRoom?.portalId ?? null,
                    };
                }
            }

            return null;
        } catch (e) {
            if (this.verbose) {
                console.warn('resolveExteriorCoordsFromPortalIndex failed', e);
            }
            return null;
        }
    }

    save () {

        if (this.manager?.npcSchedule && typeof this.manager.npcSchedule.releaseAllFollowers === 'function') {
            this.manager.npcSchedule.releaseAllFollowers();
        }


        var date = this.manager.time.getDateForNotebook();
        date = date.weekshort+', '+date.month+' '+date.day;

        var heading = date;
        var content = "I'm checking to see if plants grow overnight.";

        this.manager.hud.hudNotebook.manager.notebook.addPage(heading, content);

        this.slot = this.app.softSaveGameData();

        var tomorrow_date = this.manager.time.getTomorrowDateForSave();
        var tomorrow = tomorrow_date.weekday+', '+tomorrow_date.month+' '+tomorrow_date.day;  

        this.slot.SAVE.DATE = tomorrow;
        this.slot.SAVE.HEADLINE = this.manager.quest.getSaveHeadline().toLowerCase();

        this.manager.time.setTimeFromSleep();
        this.app.saveManager.saveGameData();
        
    }

    async garbageCollectInChunkFiles(slot, daysToAdvance = 1) {
        // Use this to find specific object kinds and types in chunks and reset or progress their states. For example, we want to close all doors. Another example, we want to fine all instances of an object and if it has a specific state, we want to change it to another state. This is useful for things like fruiting plants that grow harvestable items over time, or doors that should be closed when the player saves and exits the game.
        const slotNumber = Number(slot);
        if (!Number.isInteger(slotNumber) || slotNumber < 0) {
            console.warn('[InteriorScene] Invalid save slot for chunk garbage collection:', slot);
            return { scanned: 0, changedChunks: 0, processedEntities: 0 };
        }

        if (typeof window === 'undefined' || !window.api || typeof window.api.invoke !== 'function') {
            console.warn('[InteriorScene] IPC bridge unavailable; cannot perform garbage collection on chunk files');
            return { scanned: 0, changedChunks: 0, processedEntities: 0 };
        }

        const worldChunksWidth = Math.ceil(MAP_CONFIG.width / CHUNK_SIZE);
        const worldChunksHeight = Math.ceil(MAP_CONFIG.height / CHUNK_SIZE);

        let scanned = 0;
        let changedChunks = 0;
        let processedEntities = 0;

        for (let cy = 0; cy < worldChunksHeight; cy++) {
            for (let cx = 0; cx < worldChunksWidth; cx++) {
                scanned += 1;

                let loaded;
                try {
                    loaded = await window.api.invoke('load-chunk', { chunkX: cx, chunkY: cy, slot: slotNumber });
                } catch (_e) {
                    continue;
                }

                if (!loaded || loaded.ok !== true || !loaded.data || !Array.isArray(loaded.data.entities)) {
                    continue;
                }

                const chunkData = loaded.data;
                let chunkChanged = false;

                for (const entity of chunkData.entities) {
                    if (!entity) {
                        continue;
                    }

                    // Example: Close all doors
                    if (!entity || entity.kind !== 'object') {
                        continue;
                    }
                    if (!entity.params || typeof entity.params !== 'object' || Array.isArray(entity.params)) {
                        entity.params = {};
                    }
                    if (entity.slug?.startsWith('EXT_DOOR_') && entity.params.state !== 'CLOSED') {
                        entity.params.state = 'CLOSED';
                        processedEntities += 1;
                        chunkChanged = true;
                    }
                }

                if (!chunkChanged) {
                    continue;
                }

                const saved = await window.api.invoke('save-chunk', {
                    chunkX: cx,
                    chunkY: cy,
                    chunkData,
                    slot: slotNumber,
                });

                if (saved && saved.ok === true) {
                    changedChunks += 1;
                }
            }
        }

        console.log(`[InteriorScene] Processed ${processedEntities} entities across ${changedChunks} chunk files (scanned ${scanned})`);
        return { scanned, changedChunks, processedEntities };
    }

    async spawnItemsInChunkFiles(slot, incomingDay) {
        const slotNumber = Number(slot);
        const spawnManager = this.manager?.spawnManager;
        const allPatches = spawnManager?.getPatches?.() ?? [];
        if (allPatches.length === 0) {
            return { ok: true, processedPatches: 0, spawnedQuantity: 0, changedChunks: 0 };
        }
        if (!Number.isInteger(slotNumber) || slotNumber < 0 || !Number.isInteger(incomingDay) || incomingDay < 0) {
            return { ok: false, reason: 'invalid-save-or-day' };
        }
        const patches = allPatches.filter(patch => patch.lastProcessedDay === null || patch.lastProcessedDay < incomingDay);
        if (patches.length === 0) {
            return { ok: true, processedPatches: 0, spawnedQuantity: 0, changedChunks: 0 };
        }
        if (typeof window === 'undefined' || !window.api || typeof window.api.invoke !== 'function') {
            return { ok: false, reason: 'ipc-unavailable' };
        }

        const chunkCoords = new Map();
        for (const patch of patches) {
            for (const tile of patch.tiles) {
                if (tile.x >= MAP_CONFIG.width || tile.y >= MAP_CONFIG.height) {
                    return { ok: false, reason: 'patch-tile-out-of-bounds', patchId: patch.id };
                }
                const chunkX = Math.floor(tile.x / CHUNK_SIZE);
                const chunkY = Math.floor(tile.y / CHUNK_SIZE);
                chunkCoords.set(`${chunkX}_${chunkY}`, { chunkX, chunkY });
            }
        }

        const chunks = [];
        for (const { chunkX, chunkY } of chunkCoords.values()) {
            const loaded = await window.api.invoke('load-chunk', { chunkX, chunkY, slot: slotNumber });
            if (!loaded || loaded.ok !== true || !loaded.data) {
                console.warn(`[InteriorScene] Could not load spawn chunk ${chunkX}_${chunkY}`, loaded);
                return { ok: false, reason: 'chunk-load-failed', chunkX, chunkY };
            }
            chunks.push({
                ...loaded.data,
                chunkX: loaded.data.chunkX ?? chunkX,
                chunkY: loaded.data.chunkY ?? chunkY,
            });
        }

        const result = spawnManager.processNight(chunks, incomingDay);
        for (const chunk of result.changedChunks) {
            const chunkData = { ...chunk };
            delete chunkData.dirty;
            const saved = await window.api.invoke('save-chunk', {
                chunkX: chunk.chunkX,
                chunkY: chunk.chunkY,
                chunkData,
                slot: slotNumber,
            });
            if (!saved || saved.ok !== true) {
                console.error(`[InteriorScene] Could not save spawned items in chunk ${chunk.chunkX}_${chunk.chunkY}`, saved);
                return { ok: false, reason: 'chunk-save-failed', chunkX: chunk.chunkX, chunkY: chunk.chunkY };
            }
        }

        return {
            ok: true,
            processedPatches: result.processedPatches,
            spawnedQuantity: result.spawnedQuantity,
            changedChunks: result.changedChunks.length,
        };
    }

    async agePlantsInChunkFiles(slot, daysToAdvance = 1) {
        const slotNumber = Number(slot);
        if (!Number.isInteger(slotNumber) || slotNumber < 0) {
            console.warn('[InteriorScene] Invalid save slot for chunk aging:', slot);
            return { scanned: 0, changedChunks: 0, agedPlants: 0 };
        }

        if (typeof window === 'undefined' || !window.api || typeof window.api.invoke !== 'function') {
            console.warn('[InteriorScene] IPC bridge unavailable; cannot age chunk files');
            return { scanned: 0, changedChunks: 0, agedPlants: 0 };
        }

        const worldChunksWidth = Math.ceil(MAP_CONFIG.width / CHUNK_SIZE);
        const worldChunksHeight = Math.ceil(MAP_CONFIG.height / CHUNK_SIZE);

        let scanned = 0;
        let changedChunks = 0;
        let agedPlants = 0;

        for (let cy = 0; cy < worldChunksHeight; cy++) {
            for (let cx = 0; cx < worldChunksWidth; cx++) {
                scanned += 1;

                let loaded;
                try {
                    loaded = await window.api.invoke('load-chunk', { chunkX: cx, chunkY: cy, slot: slotNumber });
                } catch (_e) {
                    continue;
                }

                if (!loaded || loaded.ok !== true || !loaded.data || !Array.isArray(loaded.data.entities)) {
                    continue;
                }

                const chunkData = loaded.data;
                let chunkChanged = false;

                for (const entity of chunkData.entities) {
                    if (!entity || entity.kind !== 'plant') {
                        continue;
                    }

                    const currentAge = Number.isFinite(entity.age_days) ? entity.age_days : 0;
                    entity.age_days = currentAge + daysToAdvance;
                    agedPlants += 1;
                    chunkChanged = true;
                }

                if (!chunkChanged) {
                    continue;
                }

                const saved = await window.api.invoke('save-chunk', {
                    chunkX: cx,
                    chunkY: cy,
                    chunkData,
                    slot: slotNumber,
                });

                if (saved && saved.ok === true) {
                    changedChunks += 1;
                }
            }
        }

        console.log(`[InteriorScene] Aged ${agedPlants} plants across ${changedChunks} chunk files (scanned ${scanned})`);
        return { scanned, changedChunks, agedPlants };
    }

    async saveGameData(data,slot) {
        try {
            await this.agePlantsInChunkFiles(slot, 1);
        } catch (e) {
            console.error('[InteriorScene] Plant aging before save failed:', e);
        }
        try {
            await this.garbageCollectInChunkFiles(slot, 1);
        } catch (e) {
            console.error('[InteriorScene] Garbage collection before save failed:', e);
        }
        try {
            const spawnResult = await this.spawnItemsInChunkFiles(slot, data?.TIME?.DAY);
            if (spawnResult.ok) {
                data.SPAWNING = this.manager.spawnManager.toSaveData();
                console.log(`[InteriorScene] Spawned ${spawnResult.spawnedQuantity} items across ${spawnResult.changedChunks} chunks`);
            } else {
                console.warn('[InteriorScene] Nightly item spawning was not committed:', spawnResult);
            }
        } catch (e) {
            console.error('[InteriorScene] Nightly item spawning before save failed:', e);
        }

        if (this.verbose) console.log("I'm going to call save-data for slot "+slot);
        if (this.verbose) console.log(data);
        let save_data = {data:data,slot:slot};
        var self = this;
        window.api.invoke('save-data', save_data)
            .then(function(_res) {
                self.scene.stop('Interior Scene');
                self.scene.start('Save Scene', {slot: self.slot});
                return true;
            })
            .catch(function(err) {
                console.error(err);
                return false;
            });
      }
}