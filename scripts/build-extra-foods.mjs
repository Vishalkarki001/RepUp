// Builds src/lib/food/extra.json from IFCT 2017, USDA FoodData Central and recipes in scripts/extra-foods/.
// node scripts/build-extra-foods.mjs --fndds <dir> --sr <dir> --ifct <index.csv> [--in dir] [--dry] [--review file]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'src/lib/food/extra.json';

// Same rules as normalizeText(), believable() and MICRO_MAX in the app.
export const norm = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
export function believable(m) {
  const vals = [m.kcal, m.protein, m.carbs, m.fat];
  if (vals.some((v) => !Number.isFinite(v) || v < 0)) return false;
  if (m.kcal > 902 || m.protein + m.carbs + m.fat > 101) return false;
  const fromMacros = 4 * m.protein + 4 * m.carbs + 9 * m.fat;
  if (m.kcal < 20 && fromMacros < 30) return true;
  return Math.abs(fromMacros - m.kcal) <= Math.max(20, m.kcal * 0.2);
}
const SAFE_TEXT = /^[\p{L}\p{M}\p{N} ()/,.&'’+%-]+$/u;
const r1 = (v) => Math.round(v * 10) / 10;
const r2 = (v) => Math.round(v * 100) / 100;
const MICRO_KEYS = ['fiber', 'sugar', 'satFat', 'cholesterol', 'sodium', 'potassium', 'calcium', 'iron', 'magnesium', 'zinc', 'vitaminA', 'vitaminC', 'folate'];
const roundMicro = (k, v) => (['satFat', 'iron', 'zinc'].includes(k) ? r2(v) : r1(v));
const MICRO_MAX = {
  fiber: 100, sugar: 100, satFat: 100, cholesterol: 3000, sodium: 40000, potassium: 20000, calcium: 10000,
  iron: 500, magnesium: 2000, zinc: 200, vitaminA: 50000, vitaminC: 5000, folate: 10000,
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let f = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += ch;
    } else if (ch === '"') q = true;
    else if (ch === ',') {
      row.push(f);
      f = '';
    } else if (ch === '\n') {
      row.push(f);
      rows.push(row);
      row = [];
      f = '';
    } else if (ch !== '\r') f += ch;
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  return rows;
}
function readCsv(path) {
  const [head, ...rows] = parseCsv(readFileSync(path, 'utf8'));
  return rows.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((k, i) => [k, r[i]])));
}

const USDA_KEYS = {
  kcal: [208, 1008], protein: [203, 1003], fat: [204, 1004], carbs: [205, 1005], alcohol: [221, 1018],
  fiber: [291, 1079], sugar: [269, 2000], satFat: [606, 1258], cholesterol: [601, 1253], sodium: [307, 1093],
  potassium: [306, 1092], calcium: [301, 1087], iron: [303, 1089], magnesium: [304, 1090], zinc: [309, 1095],
  vitaminA: [320, 1106], vitaminC: [401, 1162], folate: [417, 1177],
};
const APPROX_CATEGORIES =
  /mixed dishes|Macaroni and cheese|Turnovers|Fried rice|Stir-fry|Egg rolls|Burritos|Nachos|Mexican|Pizza|Burgers|sandwiches|Vegetable dishes|legume dishes|Cakes and pies|Cookies and brownies|Doughnuts|Pancakes|Biscuits, muffins|Chicken patties|Fried vegetables|Coleslaw|Mashed potatoes|French fries|Soups|Smoothies|Milk shakes|Eggs and omelets|Dips, gravies|Pasta sauces|Ice cream|Pudding/i;
function loadUsda(dir, kind) {
  const col = kind === 'fndds' ? 0 : 1;
  const want = new Map(Object.entries(USDA_KEYS).map(([k, ids]) => [String(ids[col]), k]));
  const foods = readCsv(join(dir, 'food.csv'));
  const desc = new Map(foods.map((f) => [f.fdc_id, f.description]));
  const cats = kind === 'fndds' ? new Map(readCsv(join(dir, 'wweia_food_category.csv')).map((r) => [r.wweia_food_category, r.wweia_food_category_description])) : new Map();
  const recipeDish = new Set(foods.filter((f) => APPROX_CATEGORIES.test(cats.get(f.food_category_id) ?? '')).map((f) => f.fdc_id));
  const nut = new Map();
  for (const r of readCsv(join(dir, 'food_nutrient.csv'))) {
    const k = want.get(r.nutrient_id);
    if (!k || r.amount === '') continue;
    if (!nut.has(r.fdc_id)) nut.set(r.fdc_id, {});
    nut.get(r.fdc_id)[k] = Number(r.amount);
  }
  const out = new Map();
  for (const [id, n] of nut) {
    if (n.kcal === undefined || n.protein === undefined || n.carbs === undefined || n.fat === undefined) continue;
    const micro = {};
    for (const k of MICRO_KEYS) if (Number.isFinite(n[k]) && n[k] >= 0) micro[k] = n[k];
    out.set(id, { kcal: n.kcal, protein: n.protein, carbs: n.carbs, fat: n.fat, alcohol: n.alcohol ?? 0, micro, approx: recipeDish.has(id), src: `USDA ${kind === 'fndds' ? 'FNDDS' : 'SR Legacy'} ${id}: ${desc.get(id)}` });
  }
  return out;
}

// IFCT values are in grams per 100 g, energy in kJ.
function loadIfct(path) {
  const rows = readCsv(path);
  const out = new Map();
  for (const r of rows) {
    const v = (key) => {
      const k = Object.keys(r).find((x) => x.endsWith(`; ${key}`));
      const n = Number(r[k]);
      return k && r[k] !== '' && Number.isFinite(n) ? n : undefined;
    };
    const code = r['Food Code; code'];
    const kj = v('enerc');
    if (!code || kj === undefined) continue;
    const group = r['Food Group; grup'] ?? '';
    const mg = (x) => (x === undefined ? undefined : x * 1000);
    const ug = (x) => (x === undefined ? undefined : x * 1e6);
    const retinol = ug(v('retol')) ?? 0;
    const carotene = ug(v('cartbeq'));
    const micro = {
      fiber: v('fibtg'),
      satFat: v('fasat'),
      // IFCT has no cholesterol for milk products.
      cholesterol: /Egg|Poultry|Meat|Fish|Shellfish|Mollusks/i.test(group) ? mg(v('cholc')) : undefined,
      sodium: mg(v('na')),
      potassium: mg(v('k')),
      calcium: mg(v('ca')),
      iron: mg(v('fe')),
      magnesium: mg(v('mg')),
      zinc: mg(v('zn')),
      vitaminA: carotene === undefined ? undefined : retinol + carotene / 12,
      vitaminC: mg(v('vitc')),
      folate: ug(v('folsum')),
    };
    for (const k of Object.keys(micro)) if (micro[k] === undefined || micro[k] < 0) delete micro[k];
    out.set(code, {
      kcal: kj / 4.184,
      protein: v('protcnt') ?? 0,
      carbs: v('choavldf') ?? 0,
      fat: v('fatce') ?? 0,
      alcohol: 0,
      micro,
      src: `IFCT 2017 ${code}: ${r['Food Name; name']}`,
    });
  }
  return out;
}

export function fromRecipe(recipe, lookup) {
  const total = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  const micro = Object.fromEntries(MICRO_KEYS.map((k) => [k, 0]));
  const missing = new Set();
  let raw = 0;
  for (const [ref, grams] of recipe.ingredients) {
    if (!(grams > 0)) throw new Error(`${recipe.name}: bad grams for ${ref}`);
    raw += grams;
    if (ref === 'water') continue;
    const item = lookup(ref);
    if (!item) throw new Error(`${recipe.name}: unknown ingredient ${ref}`);
    const check = (carbs) => believable({ kcal: Math.round(item.kcal), protein: r1(item.protein), carbs: r1(carbs), fat: r1(item.fat) });
    // USDA carbs of spices include fibre.
    if (item.kcal > 0 && !check(item.carbs) && !check(item.carbs - (item.micro.fiber ?? 0)))
      throw new Error(`${recipe.name}: ingredient ${ref} has numbers that don't add up`);
    const f = grams / 100;
    for (const k of ['kcal', 'protein', 'carbs', 'fat']) total[k] += item[k] * f;
    for (const k of MICRO_KEYS) {
      if (item.micro[k] === undefined) {
        if (grams >= 10) missing.add(k);
      } else micro[k] += item.micro[k] * f;
    }
  }
  const cooked = recipe.cooked;
  if (!(cooked > 0) || cooked > raw * 1.05) throw new Error(`${recipe.name}: cooked weight ${cooked} g for ${raw} g of ingredients`);
  const per = 100 / cooked;
  const m = {};
  for (const k of MICRO_KEYS) if (!missing.has(k)) m[k] = micro[k] * per;
  return {
    kcal: total.kcal * per,
    protein: total.protein * per,
    carbs: total.carbs * per,
    fat: total.fat * per,
    alcohol: 0,
    micro: m,
    src: `Recipe: ${recipe.ingredients.map(([r, g]) => `${r} ${g} g`).join(', ')} → ${cooked} g cooked`,
  };
}

function existingNames() {
  const names = new Map();
  const ts = readFileSync('src/lib/food/foods.ts', 'utf8');
  for (const m of ts.matchAll(/^\s*\['((?:[^'\\]|\\.)+)', '((?:[^'\\]|\\.)*)',/gm)) {
    names.set(norm(m[1]), `foods.ts: ${m[1]}`);
    for (const a of m[2].split(',')) if (norm(a)) names.set(norm(a), `foods.ts: ${m[1]} (other name)`);
  }
  for (const r of JSON.parse(readFileSync('src/lib/food/indb.json', 'utf8'))) names.set(norm(r[0]), `indb.json: ${r[0]}`);
  return names;
}

function cleanServings(spec, name, problems) {
  if (!spec) return '';
  const parts = String(spec)
    .split('|')
    .map((p) => {
      const i = p.lastIndexOf(':');
      return { label: p.slice(0, i).trim(), grams: Number(p.slice(i + 1)) };
    });
  const ok = parts.filter((p) => p.label && SAFE_TEXT.test(p.label) && !p.label.includes(':') && p.grams >= 1 && p.grams <= 1000);
  if (ok.length !== parts.length) problems.push(`${name}: bad serving dropped (${spec})`);
  return ok.map((p) => `${p.label}:${r1(p.grams)}`).join('|');
}
const cleanAliases = (s) =>
  [...new Set(String(s ?? '').split(',').map((a) => a.trim()).filter((a) => a && a.length <= 40 && SAFE_TEXT.test(a)))].join(',');

function args() {
  const a = process.argv.slice(2);
  const get = (k) => {
    const i = a.indexOf(k);
    return i >= 0 ? a[i + 1] : undefined;
  };
  return { fndds: get('--fndds'), sr: get('--sr'), ifct: get('--ifct'), dir: get('--in') ?? 'scripts/extra-foods', dry: a.includes('--dry'), review: get('--review') };
}

function main() {
  const opt = args();
  if (!opt.fndds || !opt.sr || !opt.ifct) throw new Error('Usage: --fndds <dir> --sr <dir> --ifct <index.csv> [--in dir] [--dry] [--review file]');
  const usda = new Map([...loadUsda(opt.fndds, 'fndds'), ...loadUsda(opt.sr, 'sr')]);
  const ifct = loadIfct(opt.ifct);
  const lookup = (ref) => {
    const [kind, id] = ref.split(':');
    return kind === 'ifct' ? ifct.get(id) : kind === 'usda' ? usda.get(id) : undefined;
  };
  const read = (f) => (existsSync(join(opt.dir, f)) ? JSON.parse(readFileSync(join(opt.dir, f), 'utf8')) : []);
  const picks = [
    ...read('ifct.json').map((p) => ({ ...p, from: () => ifct.get(p.code) ?? null, ref: `ifct:${p.code}` })),
    ...read('usda.json').map((p) => ({ ...p, from: () => usda.get(String(p.fdc)) ?? null, ref: `usda:${p.fdc}` })),
    ...read('recipes.json').map((p) => ({ ...p, flags: [...new Set(`a${p.flags ?? ''}`)].join(''), from: () => fromRecipe(p, lookup), ref: 'recipe' })),
    // Two AI estimates that agree (checked by hand), always shown as approx.
    ...read('estimates.json').map((p) => ({ ...p, flags: [...new Set(`a${p.flags ?? ''}`)].join(''), from: () => ({ ...p.per100, alcohol: 0, micro: p.micro ?? {}, approx: true, src: p.src }), ref: 'estimate' })),
  ];

  const existing = existingNames();
  const taken = new Map(); // our new names and other names → food name
  const slugs = new Set();
  const rows = [];
  const review = [];
  const problems = [];
  for (const p of picks) {
    const name = String(p.name ?? '').trim();
    if (!name || name.length > 80 || !SAFE_TEXT.test(name)) {
      problems.push(`bad name: ${JSON.stringify(p.name)} (${p.ref})`);
      continue;
    }
    let v;
    try {
      v = p.from();
    } catch (e) {
      problems.push(e.message);
      continue;
    }
    if (!v) {
      problems.push(`${name}: source not found (${p.ref})`);
      continue;
    }
    if (v.alcohol > 0.5) {
      problems.push(`${name}: has alcohol: left out`);
      continue;
    }
    const m = { kcal: Math.round(v.kcal), protein: r1(v.protein), carbs: r1(v.carbs), fat: r1(v.fat) };
    if (!believable(m)) {
      problems.push(`${name}: numbers don't add up (${m.kcal} kcal vs ${Math.round(4 * m.protein + 4 * m.carbs + 9 * m.fat)} from P/C/F): left out`);
      continue;
    }
    const key = norm(name);
    if (existing.has(key)) {
      problems.push(`${name}: already in the app (${existing.get(key)})`);
      continue;
    }
    if (taken.has(key)) {
      problems.push(`${name}: listed twice`);
      continue;
    }
    const slug = key.replace(/ /g, '-').slice(0, 60);
    if (slugs.has(slug)) {
      problems.push(`${name}: same id as another new food`);
      continue;
    }
    const aliases = cleanAliases(p.aliases)
      .split(',')
      .filter((a) => a && !existing.has(norm(a)) && !taken.has(norm(a)) && norm(a) !== key)
      .join(',');
    const servings = cleanServings(p.servings, name, problems);
    const flags = [...new Set(`${v.approx ? 'a' : ''}${String(p.flags ?? '').replace(/[^aol]/g, '')}`)].join('');
    const micro = {};
    for (const k of MICRO_KEYS) {
      const x = v.micro[k];
      if (x === undefined || !Number.isFinite(x) || x < 0) continue;
      if (x > MICRO_MAX[k]) problems.push(`${name}: ${k} ${x} is above the app's limit: left out`);
      else micro[k] = roundMicro(k, x);
    }
    if (micro.satFat !== undefined && micro.satFat > m.fat) delete micro.satFat;
    taken.set(key, name);
    for (const a of aliases.split(',')) if (a) taken.set(norm(a), name);
    slugs.add(slug);
    rows.push([name, aliases, m.kcal, m.protein, m.carbs, m.fat, servings, flags, micro]);
    review.push([name, m.kcal, m.protein, m.carbs, m.fat, servings, flags.includes('a') ? '~ approx' : 'exact', aliases, v.src].join('\t'));
  }
  rows.sort((a, b) => a[0].localeCompare(b[0]));
  console.log(`${rows.length} new foods (${picks.length} picked, ${picks.length - rows.length} left out)`);
  if (problems.length) console.log(`\nLeft out / fixed:\n  ${problems.join('\n  ')}`);
  if (opt.review) writeFileSync(opt.review, ['name\tkcal\tprotein\tcarbs\tfat\tservings\tvalues\tother names\tsource', ...review.sort()].join('\n') + '\n');
  if (!opt.dry) {
    writeFileSync(OUT, JSON.stringify(rows, null, 0));
    console.log(`→ ${OUT}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) main();
