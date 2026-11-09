import TreeFactory from "./tree-factory.js";
import TreeRegistry from "./tree-registry.js";


/* Tree Manager Class */

export default class TreeManager {

    constructor(scene) {
        this.scene = scene;
        this.factory = new TreeFactory(this.scene);
        this.registry = new TreeRegistry();

        this.locale = this.scene[this.scene.place];

    }

    update () {

    }

    setCollider() {
        var self = this;
        Object.entries(this.registry.registry).forEach(([key, values]) => {
            if (values != null && values.length > 0) {
                values.forEach(value => {
                    
                        value.setCollision();
                    
                });
            }
        });
        
    }
    

    newTree (slug, days_old = 0, appearance = null) {
        return this.factory.newTree(slug, days_old, appearance);
    }

    treeInfo (slug) {
        return this.factory.treeInfo(slug);
    }

    discardTree (tree) {
        tree.destroy();
    }

    newTreeToWorld (_x,_y,slug,days_old=0, options = {}) {
        if (!this.isInWorldBounds(_x, _y)) {
            return false;
        }

        const appearance = options?.appearance ?? options?.treeVisual ?? options?.visual ?? null;
        var tree = this.newTree(slug, days_old, appearance);
        var result = this.putTreeInWorld(tree,_x,_y, options);
        if (!result) {
            try { tree.destroy(); } catch (e) {}
            console.warn('Could not put this tree in the world from tree manager: '+slug);
            return false;
        }
        this.registerTreeSpawnPatch(tree, _x, _y, options);
        return result; // return the tree instance on success
    }

    registerTreeSpawnPatch(tree, worldX, worldY, options = {}) {
        if (options?.syncChunk === false) {
            return null;
        }

        const spawnManager = this.scene?.manager?.spawnManager;
        const spawnType = options?.spawnPatchType ?? 'ASH';
        if (!spawnManager?.spawners?.[spawnType]) {
            return null;
        }

        const tileX = Math.round(worldX);
        const tileY = Math.round(worldY);
        const id = `${spawnType}:${tileX}_${tileY}`;
        const existing = spawnManager.getPatch(id);
        if (existing != null) {
            return existing;
        }

        const tiles = [];
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                const x = tileX + dx;
                const y = tileY + dy;
                if (this.isInWorldBounds(x, y) && (x != tileX || y != tileY)) {
                    tiles.push({ x, y });
                }
            }
        }

        return spawnManager.createAndRegisterPatch(id, spawnType, tiles);
    }

    putTreeInWorld (tree, _x, _y, options = {}) {
        if (!this.isInWorldBounds(_x, _y)) {
            return false;
        }

        const added = this.registry.placeTree(tree, _x, _y);
        if (!added) return false;

        // Also register tree metadata in chunk storage when available
        try {
            const syncChunk = options?.syncChunk !== false;
            if (syncChunk) {
                const cm = this.scene?.exterior?.chunkManager;
                const worldSystem = this.scene?.exterior?.worldSystem || (typeof window !== 'undefined' ? window.WorldSystemInstance : null);
                if (cm) {
                    const chunk = cm.getChunkAtTile(_x, _y);
                    if (chunk) {
                        const local = chunk.worldToLocal(_x, _y);
                        if (local) {
                            const slug = tree?.info?.slug ?? tree?.name ?? 'UNKNOWN';
                            const treeVisual = (typeof tree.getVisualData === 'function') ? tree.getVisualData() : tree.appearance ?? null;
                            chunk.addTree(slug, local.x, local.y, { age_days: tree.day, treeVisual });
                            if (worldSystem && typeof worldSystem.markDirty === 'function') {
                                try { worldSystem.markDirty(chunk); } catch (e) {}
                            } else {
                                try { chunk.dirty = true; } catch (e) {}
                            }
                        }
                    }
                }
            }
        } catch (e) {}

        return tree;
    }

    isInWorldBounds (_x, _y) {
        const inWorldBounds = this.scene?.exterior?.inWorldBounds;
        if (typeof inWorldBounds === 'function') {
            return inWorldBounds(_x, _y);
        }
        return true;
    }


}