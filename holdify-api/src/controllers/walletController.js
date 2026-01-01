// ...existing code...
import { readFile } from 'fs/promises';
import { pickRandomItems } from '../utils/random.js';

const loadJson = async (relPath) => {
  const url = new URL(relPath, import.meta.url);
  const raw = await readFile(url, 'utf8');
  return JSON.parse(raw);
};

const normalizeTraits = (raw) => {
  if (!Array.isArray(raw)) return [];
  const looksGrouped = raw.every((g) => g && typeof g === 'object' && Array.isArray(g.items));
  if (looksGrouped) return raw;
  const map = new Map();
  for (const e of raw) {
    if (!e || typeof e !== 'object') continue;
    const { type, name, image, xp } = e;
    if (!type || !name) continue;
    if (!map.has(type)) map.set(type, []);
    map.get(type).push({ name, image: image || '', xp: typeof xp === 'number' ? xp : 1 });
  }
  const grouped = [];
  for (const [type, items] of map.entries()) grouped.push({ type, items });
  return grouped;
};

export async function getTraits(req, res) {
  try {
    const traits = await loadJson('../data/traits.json');
    return res.json(traits);
  } catch (err) {
    console.error('getTraits error', err);
    return res.status(500).json({ error: 'Failed to load traits' });
  }
}

export async function connectWallet(req, res) {
  try {
    const { address } = req.body || {};
    const N = Math.floor(Math.random() * 10) + 1;
    const rawTraits = await loadJson('../data/traits.json');
    const badgesData = await loadJson('../data/badges.json');

    const traitsData = normalizeTraits(rawTraits);

    const pool = [];
    for (const group of traitsData) {
      if (!group || typeof group !== 'object') continue;
      const { type, items } = group;
      if (!Array.isArray(items)) continue;
      for (const item of items) {
        if (!item || !item.name) continue;
        pool.push({
          type,
          name: item.name,
          image: item.image || '',
          xp: typeof item.xp === 'number' ? item.xp : 1
        });
      }
    }

    if (pool.length === 0) {
      console.error('connectWallet: pool empty', { traitsData });
      return res.status(500).json({ error: 'No trait items available' });
    }

    const countToPick = Math.min(N, pool.length);

    // If an address is provided, use a deterministic seeded selection
    let selectedTraits;
    if (address && typeof address === 'string') {
      // simple hash -> seed
      let h = 2166136261 >>> 0;
      for (let i = 0; i < address.length; i++) {
        h = Math.imul(h ^ address.charCodeAt(i), 16777619) >>> 0;
      }
      // mulberry32 seeded RNG
      function mulberry32(a) {
        return function () {
          let t = (a += 0x6d2b79f5) | 0;
          t = Math.imul(t ^ (t >>> 15), t | 1);
          t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
      }
      const rand = mulberry32(h);

      // seeded shuffle of indices
      const indices = pool.map((_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      selectedTraits = indices.slice(0, countToPick).map((i) => pool[i]);
    } else {
      selectedTraits = pickRandomItems(pool, countToPick);
    }

    const selectedByType = {};
    for (const t of selectedTraits) {
      selectedByType[t.type] = selectedByType[t.type] || new Set();
      selectedByType[t.type].add(t.name);
    }

    const specialBadges = [];
    for (const group of traitsData) {
      if (!group || !Array.isArray(group.items)) continue;
      const allNames = group.items.map((i) => i && i.name).filter(Boolean);
      if (allNames.length === 0) continue;
      const selectedNames = selectedByType[group.type] || new Set();
      const hasAll = allNames.every((n) => selectedNames.has(n));
      if (hasAll) {
        const badge = (badgesData || []).find((b) => b.type === group.type);
        if (badge) specialBadges.push(badge);
      }
    }

    const totalXp = selectedTraits.reduce((s, t) => s + (Number(t.xp) || 0), 0);
    const multiplierProduct = specialBadges.reduce((prod, b) => prod * (Number(b.multiplier) || 1), 1);
    const totalPoints = Math.round(totalXp * multiplierProduct);

    return res.json({
      selectedTraits,
      specialBadges,
      randomCount: countToPick,
      totalXp,
      totalPoints
    });
  } catch (err) {
    console.error('connectWallet error', err);
    return res.status(500).json({ error: 'Failed to simulate connect' });
  }
}