/*
 * SmartBuild AI — детерминированный движок отбора и оценки материалов.
 * Работает и в браузере (window.SBEngine), и на сервере (require).
 * Он НЕ является искусственным интеллектом: он только готовит кандидатов
 * для Gemini и даёт резервный результат, если ИИ недоступен.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SBEngine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CATEGORIES = ['walls', 'insulation', 'roofing', 'floors', 'facade'];
  var CLIMATES = ['cold', 'moderate', 'hot_dry', 'humid'];
  var CRITERIA = ['strength', 'price', 'thermal', 'moisture', 'fire', 'durability'];

  // Какие критерии вообще имеют смысл для категории
  var RELEVANT = {
    walls: ['strength', 'price', 'thermal', 'moisture', 'fire', 'durability'],
    insulation: ['price', 'thermal', 'moisture', 'fire', 'strength', 'durability'],
    roofing: ['price', 'durability', 'moisture', 'fire', 'strength'],
    floors: ['price', 'durability', 'moisture', 'fire'],
    facade: ['price', 'durability', 'moisture', 'fire']
  };

  // Ранжирование горючести (детерминированная шкала, а не данные материала)
  var FIRE_SCORE = { NG: 1, A1: 1, G1: 0.75, G2: 0.55, G3: 0.35, G4: 0.2, E: 0.3 };

  function num(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = typeof v === 'number' ? v : parseFloat(String(v).replace(',', '.').replace(/\s/g, ''));
    return isFinite(n) ? n : null;
  }

  /** Стоимость материала на 1 м² (₸) или null, если данных не хватает. */
  function costPerM2(m) {
    var price = num(m.price_kzt);
    if (price === null || price <= 0) return null;
    var unit = String(m.price_unit || '').trim();
    if (unit === 'm2') return price;
    if (unit === 'm3') {
      var t = num(m.layer_thickness_m);
      return t ? price * t : null;
    }
    var per = num(m.units_per_m2); // шт / листов / упаковок / кг на 1 м²
    return per ? price * per : null;
  }

  function normalize(values, higherIsBetter) {
    // values: массив чисел или null -> массив 0..1 или null
    var present = values.filter(function (v) { return v !== null; });
    if (!present.length) return values.map(function () { return null; });
    var min = Math.min.apply(null, present), max = Math.max.apply(null, present);
    return values.map(function (v) {
      if (v === null) return null;
      if (max === min) return 0.75; // все одинаковые — нейтрально-хорошо
      var r = (v - min) / (max - min);
      return higherIsBetter ? r : 1 - r;
    });
  }

  function mostCommon(arr) {
    var c = {}, best = null, bestN = 0;
    arr.forEach(function (a) { if (!a) return; c[a] = (c[a] || 0) + 1; if (c[a] > bestN) { bestN = c[a]; best = a; } });
    return best;
  }

  function wearToNumber(w) {
    var n = num(w);
    return n; // 23 < 31 < 32 < 33 < 43
  }

  /**
   * Веса критериев: приоритеты пользователя (по порядку 3/2/1),
   * остальные — 0.5; поправки на климат.
   */
  function buildWeights(category, priorities, climate) {
    var rel = RELEVANT[category] || CRITERIA;
    var w = {};
    rel.forEach(function (c) { w[c] = 0.5; });
    (priorities || []).slice(0, 3).forEach(function (p, i) {
      if (rel.indexOf(p) !== -1) w[p] = [3, 2, 1][i];
    });
    if (climate === 'cold') { if (w.thermal !== undefined) w.thermal *= 1.5; if (w.durability !== undefined) w.durability *= 1.3; }
    if (climate === 'humid') { if (w.moisture !== undefined) w.moisture *= 1.6; }
    if (climate === 'hot_dry') { if (w.thermal !== undefined) w.thermal *= 1.2; if (w.durability !== undefined) w.durability *= 1.2; }
    return w;
  }

  /**
   * Главная функция: отбор по категории + оценка + бюджет.
   * input: { category, area_m2, budget_kzt, climate, priorities[] }
   */
  function rank(materials, input) {
    var cat = input.category;
    var list = materials.filter(function (m) { return m.category === cat; });
    var area = num(input.area_m2);
    var budget = num(input.budget_kzt);
    var weights = buildWeights(cat, input.priorities, input.climate);

    var cost = list.map(costPerM2);
    var lambda = list.map(function (m) { return num(m.lambda_w_mk); });
    var strength = list.map(function (m) { return num(m.strength_mpa); });
    var fire = list.map(function (m) { var k = String(m.fire_rank || '').toUpperCase(); return FIRE_SCORE[k] !== undefined ? FIRE_SCORE[k] : null; });

    // Влага: водопоглощение сравниваем только в одной (самой частой) единице; плюс морозостойкость
    var waUnit = mostCommon(list.map(function (m) { return num(m.water_absorption) !== null ? m.water_absorption_unit : null; }));
    var wa = list.map(function (m) { return (num(m.water_absorption) !== null && m.water_absorption_unit === waUnit) ? num(m.water_absorption) : null; });
    var frost = list.map(function (m) { return num(m.frost_cycles); });

    // Долговечность: гарантия/срок службы, класс износа (полы), морозостойкость
    var life = list.map(function (m) {
      var a = num(m.warranty_years), b = num(m.service_life_years);
      if (a === null && b === null) return null;
      return Math.max(a || 0, b || 0);
    });
    var wear = list.map(function (m) { return wearToNumber(m.wear_class); });

    var nCost = normalize(cost, false);
    var nLambda = normalize(lambda, false);
    var nStrength = normalize(strength, true);
    var nWa = normalize(wa, false);
    var nFrost = normalize(frost, true);
    var nLife = normalize(life, true);
    var nWear = normalize(wear, true);

    function avg(a, b) {
      if (a === null && b === null) return null;
      if (a === null) return b; if (b === null) return a;
      return (a + b) / 2;
    }

    var results = list.map(function (m, i) {
      var scores = {
        price: nCost[i],
        thermal: nLambda[i],
        strength: nStrength[i],
        fire: fire[i],
        moisture: avg(nWa[i], nFrost[i]),
        durability: avg(avg(nLife[i], nWear[i]), cat === 'floors' ? null : nFrost[i])
      };
      var sum = 0, wsum = 0, wAll = 0, missing = [];
      Object.keys(weights).forEach(function (c) {
        wAll += weights[c];
        if (scores[c] === null || scores[c] === undefined) { missing.push(c); return; }
        sum += scores[c] * weights[c]; wsum += weights[c];
      });
      var coverage = wAll ? wsum / wAll : 0;
      var base = wsum ? sum / wsum : 0;
      // Чем меньше данных — тем осторожнее итоговый балл
      var score = base * (0.6 + 0.4 * coverage);

      var c = cost[i];
      var total = (c !== null && area) ? Math.round(c * area) : null;
      var budgetStatus = 'unknown';
      if (total !== null && budget !== null) budgetStatus = total <= budget ? 'within' : 'over';
      else if (budget === null) budgetStatus = 'no_budget';
      if (budgetStatus === 'over') score *= 0.7;

      return {
        id: m.id,
        score: Math.round(score * 100),
        coverage: Math.round(coverage * 100),
        criteria: scores,
        missing: missing,
        cost_per_m2: c !== null ? Math.round(c) : null,
        total_cost: total,
        budget_status: budgetStatus
      };
    });

    results.sort(function (a, b) { return b.score - a.score; });
    return { weights: weights, results: results, water_absorption_unit: waUnit };
  }

  return {
    CATEGORIES: CATEGORIES, CLIMATES: CLIMATES, CRITERIA: CRITERIA, RELEVANT: RELEVANT,
    costPerM2: costPerM2, rank: rank, buildWeights: buildWeights, num: num
  };
});
