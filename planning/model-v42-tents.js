/* A what-if on model v4.2 (revision D), 22 Dec 2026: tents as the place guests sleep.
   Not a new model. It takes the shared week of planning/model-v42-volume.js (twenty guests two to a room, six nights,
   US$1,800, a borrowed house at ₹5,480 a head-night with meals) and changes one thing: where the guests sleep.
   Five ways are costed: a tented stay that already stands in these hills, taken from Sunday to Friday; a camp of our
   own on leased land; tents hired from an event firm; a few tents as extra beds beside a borrowed house; and our own
   camp let to others at weekends.
   Everything is at 2028 prices, before GST, on the thin terms of revision D. A camp of our own is not bought through
   the licensed partner, so the partner's fee is charged on the ground services only (transport, guides, the scholar).
   Marks: every camp figure is an estimate [E] until a maker, an operator and a landowner quote. The ranges come from
   planning/research/tents/01 to 03 and from the six-tent costing of decision log 17.2 (b).
   Revision 2, after the independent check (research/tents/05-check.md): the build and the season's fixed costs are
   raised (100 / 180 / 300 and 50 / 65 / 85, from 82 / 148 / 240 and 38 / 54 / 78); interest is charged on the money put
   in; the crew, the teacher and the guides are fed; published prices of tented stays are brought to 2028 money, taxed
   at 18% and shown at three levels, the middle one first; a hall is paid for; the year is shown with a hosted team
   where the weeks pass what the founder can hold; the season is 16 to 18 weeks, not 21; the four tents beside a house
   carry a second teacher, pitching and a reserve; a camp of eight tents is costed, since a farm's limit is eight units.
   Revision 3, after the second pass: a tented stay is also shown with a fifth off for a midweek block; the matching
   tent-night price is given in today's money and with the right tax; the year is shown with one convener added to the
   lean company; table 9 compares like for like; hire at ₹5,000 a day is shown for a single week.
   Run: node planning/model-v42-tents.js            (plain)
        node planning/model-v42-tents.js --md       (markdown)                                                        */

var V = require('./model-v42-volume.js');
var M = V.M, ext = M.ext, LAKH = 1e5, FX = 88;
var md = process.argv.indexOf('--md') >= 0;
function f(x, d) { return M.f(x, d); }
function row(cells) { return md ? '| ' + cells.join(' | ') + ' |' : cells.join('  ·  '); }
function head(cells) { console.log(row(cells)); if (md) console.log('|' + cells.map(function () { return '---'; }).join('|') + '|'); }
function h(t) { console.log('\n' + (md ? '## ' : '') + t + '\n'); }

var S = V.DESIGNS.shared;                 // the shared week in a borrowed house
var NIGHTS = 6, GUESTS = 20;
var HOSTED = V.PEOPLE.hosted.cost + V.OVER;    // the company once conveners hold the room in the founder's place (162)
var CONVENER = V.LEAN + 25;                    // the lean company with one convener, who holds the weeks past the founder's eleven (92.5)

/* ---- a camp of our own: twelve guest tents, two beds each, a bath to each; ten for twenty guests, one each for the host and the scholar ---- */
var TENTS = 12, SOLD = 10;
var CAMPS = {
  plain: { name: 'Plain: cottage tents on plinths, proper beds, a simple bath of its own to each tent, a dining tent and a hall tent',
    perTent: 5, common: 40, fixed: 50, v: 2250 },
  comfort: { name: 'Quiet comfort: safari tents on raised decks under a fly roof, a hard-floored bath to each tent, a dining tent and a hall tent',
    perTent: 10, common: 60, fixed: 65, v: 2550 },
  city: { name: 'Tent-city standard: air-conditioned tents with large common buildings, as the listed operator builds them',
    perTent: 18.5, common: 78, fixed: 85, v: 2950 }
};
var FARM = { name: 'Eight tents at quiet comfort, the most a farm\'s registration allows', perTent: 10, common: 50, fixed: 50, v: 2550, tents: 8 };
/* perTent: ₹ lakh a guest tent, set up, with plinth or deck, beds, furniture and bath. common: ₹ lakh for the shared parts
   (kitchen, dining and hall tents, staff tents, power, water, sewage, paths and lights, a dry store, safety, a reserve).
   In all: plain ₹100 lakh (₹8.3 lakh a tent), quiet comfort ₹180 lakh (₹15 lakh), tent-city standard ₹300 lakh (₹25 lakh).
   Anchors (research/tents/02 and 03): a bare cottage tent ₹0.7 to 1.35 lakh and a bare safari tent ₹2.5 lakh before tax and
   fitting [V]; a maker's claim of about ₹11 lakh a unit for a whole property [V, a sales claim]; the listed operator's ₹15 to
   20 lakh a tent with common buildings at 80 to 200 tents, 2023-24 [V]; a fifth to a third more here for decks, drainage, wind
   anchors and a dry store [E]; our own six-tent costing of 2026, ₹70 lakh (₹11.7 lakh a tent) [E].
   fixed: ₹ lakh a season whether guests come or not: crew for the open months and a keeper for the closed ones, land rent,
   taking the camp down before the rains and putting it up after, upkeep, linen, gas, diesel and water, permits and insurance.
   The six-tent costing put nine crew at ₹22 lakh and the whole at ₹39 lakh a year; twelve tents need more hands.
   v: ₹ a head-night for food, laundry and the village's fee (the six-tent costing used ₹2,250), with ₹350 for the food of the
   crew, the teacher and the guides.
   LIFE: years over which the build is written off (the listed operator writes its tents off over five; decks and plumbing last
   longer, canvas in this damp perhaps less). INTEREST: charged on half the build, the average balance. */
var LIFE = 5, INTEREST = 0.10;
function capex(c) { return (c.tents || TENTS) * c.perTent + c.common; }
function burden(c) { return c.fixed + capex(c) / LIFE + INTEREST * capex(c) / 2; }

/* one week in a camp of our own, before the camp's fixed costs: the model's own-house route with no rent */
function campWeek(c, usd, heads, sell) {
  var o = ext(S.o, { gwUsd: usd, gwOwnMkt: sell == null ? 0.15 : sell, gwFees: 0.035, houseVar: c.v, groundNoRooms: true, gwExtraRooms: 2 * NIGHTS });
  var L = M.gathering(o, heads || GUESTS, 'own');
  L.room = 0;                               // no room is bought and no rent is paid by the night: the land rent is in the fixed costs
  var u = M.unit(o, L, 1, o.houseRent, 0.15);
  return { rev: u.rev, cost: u.cost, gp: u.gp, gm: u.gm };
}
function ownYear(c, n, usd, heads, company) { return n * campWeek(c, usd, heads).gp - (company == null ? V.LEAN : company) - burden(c); }

/* the same week in tents that someone else owns: a price a tent-night for two, with or without meals, bought like a room */
function hiredWeek(tentNight, meals, usd, heads, gst, extra) {
  var perHead = tentNight / 2 + (meals || 0);                    // two to a tent
  var o = ext(S.o, { gwUsd: usd, gwOwnMkt: 0.15, gwFees: 0.035, gwRoom: perHead, gstRooms: gst == null ? 0.18 : gst,
    gwExtraRooms: Math.round(2 * NIGHTS * (tentNight + (meals || 0)) / perHead) });   // the host and the scholar each take a tent alone
  var L = M.gathering(o, heads || GUESTS, 'own');
  L.extra = (L.extra || 0) + (extra || 0);
  var u = M.unit(o, L, 0, o.houseRent, 0.15);
  return { rev: u.rev, cost: u.cost, gp: u.gp, gm: u.gm };
}
function houseWeek(usd, heads, d) { return V.week({ heads: heads || GUESTS, o: (d || S).o }, usd); }
function houseNoFee(usd) { return V.week({ heads: GUESTS, o: ext(S.o, { groundNoRooms: true }) }, usd); }

/* a tented stay that already stands in these hills (research/tents/03 §1): tents with a bed and a bath of their own sell at
   about ₹5,000 to 9,500 a night for two in 2026. Two published prices are brought to 2028 money at 6% a year and taxed at 18%
   above ₹7,500 a tent-night and at 5% up to it (the lower one passes the line by 2028; the block case falls under it).
   The middle is the plain average of the two. None is a block quote. */
var UP = 1.06 * 1.06, HALL = 60000;       // [E] a hall or meeting tent for the week, which a resort charges for
function r50(x) { return Math.round(x / 50) * 50; }
var STAY_LOW = { name: 'A tented stay, the lower published price (₹7,250 for two today, meals and tax in: Mulshi)', tent: r50(6900 * UP), meals: 0 };
var STAY_HIGH = { name: 'A tented stay, the upper published price (₹9,500 for two and tax today, breakfast only; other meals ₹1,200 a head)',
  tent: r50(9500 * UP), meals: r50(1200 * UP) };
var STAY_MID = { name: 'A tented stay, the middle of the two published prices', tent: (STAY_LOW.tent + STAY_HIGH.tent) / 2, meals: (STAY_LOW.meals + STAY_HIGH.meals) / 2 };
var STAY_BLOCK = { name: 'A tented stay, the middle price with a fifth off for a midweek block [E]', tent: STAY_MID.tent * 0.8, meals: STAY_MID.meals * 0.8 };
var STAYS = [STAY_MID, STAY_BLOCK, STAY_LOW, STAY_HIGH];
function gstFor(tent) { return tent <= 7500 ? 0.05 : 0.18; }   // GST on a room: 5% up to ₹7,500 a night, 18% above
function stayWeek(c, usd, heads) { return hiredWeek(c.tent, c.meals, usd, heads, gstFor(c.tent), HALL); }

var W_HOUSE = houseWeek(1800), W_BETTER = V.week(V.BETTER, 1800);
function breakEvenUsd(fn) { var lo = 200, hi = 6000; for (var i = 0; i < 40; i++) { var mid = (lo + hi) / 2; if (fn(mid) > 0) hi = mid; else lo = mid; } return Math.round(hi / 10) * 10; }

/* ---- tents hired from an event firm: a price a tent a day, with a least number of days ---- */
var SITE = 2500;                              // [E] meals, baths, power and ground for a guest in a hired tent, a head-night
var HIRED = [
  { name: 'One week: ₹8,000 a tent a day, ten days at least [V, a listing], so ₹13,300 a night used', tent: 13300, meals: SITE },
  { name: 'One week in the larger tent: ₹11,000 a day, ten days at least [V, a listing]', tent: 18300, meals: SITE },
  { name: 'One week at ₹5,000 a day [S, one listing], ten days at least, before freight and pitching', tent: 8300, meals: SITE },
  { name: 'Two weeks back to back at ₹8,000 a day: fourteen days, twelve nights used', tent: 9300, meals: SITE },
  { name: 'Two weeks back to back at ₹5,000 a day [S, one listing], before freight and pitching', tent: 5800, meals: SITE },
  { name: 'A hired camp at the guess on file (₹6,000 a guest-night, meals in the price)', tent: 12000, meals: 0 }
];

/* ---- a few tents beside a borrowed house ---- */
var BESIDE_SERVICE = 2500;                  // [E] what the house charges a head-night for a guest in a tent on its ground: meals, water, power
var BESIDE_CAPEX = 4 * 5 + 4 + 2;           // four plain tents with baths, set up (₹5 lakh each), ₹4 lakh for water, waste, power and paths, ₹2 lakh in reserve
var BESIDE_PITCH = 1;                       // ₹ lakh a season to strike, store and pitch
var BESIDE_WEEKS = 11;
var BESIDE = [
  { name: 'Eight more guests at the sharing price (US$1,800)', extra: 8, usd: 1800 },
  { name: 'Eight more guests at a tent price of US$1,500', extra: 8, usd: 1500 },
  { name: 'Four of the eight tent places fill, at US$1,500', extra: 4, usd: 1500 },
  { name: 'None of the tent places fill', extra: 0, usd: 1500 }
];
function besideWeek(c) {
  var heads = GUESTS + c.extra;
  var avgUsd = (GUESTS * 1800 + c.extra * c.usd) / heads;
  var blended = (GUESTS * V.TWIN + c.extra * BESIDE_SERVICE) / heads;   // twenty at the house rate, the rest at the service rate
  var o = ext(S.o, { gwUsd: avgUsd, gwOwnMkt: 0.15, gwFees: 0.035, gwRoom: blended, gwExtraRooms: Math.round(V.OWN * V.SINGLE / blended),
    gwTravel: S.o.gwTravel + (c.extra > 0 ? 20000 : 0), guides: heads > 24 ? 4 : 3 });
  var L = M.gathering(o, heads, 'own');
  L.extra = (L.extra || 0) + (BESIDE_CAPEX / 3 + BESIDE_PITCH) * LAKH / BESIDE_WEEKS     // the tents, written off over three seasons, and pitching
    + (heads > 24 ? (NIGHTS + 1) * o.teacher : 0);                                       // a second practice teacher above 24 guests
  var u = M.unit(o, L, 0, o.houseRent, 0.15);
  return { rev: u.rev, cost: u.cost, gp: u.gp, gm: u.gm };
}

function print() {
  h('1. One week of twenty (₹ lakh left by the week, 2028 prices): where the guests sleep');
  head(['Where', 'A head-night, before tax', 'Left at US$1,800', 'Left at US$1,500', 'The price at which the week leaves nothing', 'Carried a year, guests or no guests', 'Money put in first']);
  function line(name, hn, fn, fixed, put, be) { console.log(row([name, hn, f(fn(1800), 2), f(fn(1500), 2), be === false ? 'see table 5' : 'US$' + f(breakEvenUsd(fn)), fixed, put])); }
  line('A borrowed house, as costed (18% GST)', '₹' + f(V.TWIN), function (u) { return houseWeek(u).gp; }, 'none', 'none');
  line('A borrowed house on better terms (a midweek block, 5% GST)', '₹4,500', function (u) { return V.week(V.BETTER, u).gp; }, 'none', 'none');
  STAYS.forEach(function (c) { line(c.name, '₹' + f(c.tent / 2 + c.meals), function (u) { return stayWeek(c, u).gp; }, 'none', 'none'); });
  Object.keys(CAMPS).forEach(function (k) { var c = CAMPS[k];
    line('A camp of our own, before what it carries. ' + c.name, '₹' + f(c.v) + ' (food, laundry, village fee)', function (u) { return campWeek(c, u).gp; }, f(burden(c), 1), f(capex(c), 1), false); });
  console.log('\nThe tented stays are 2026 published prices brought to 2028 money, with GST (18% above ₹7,500 a tent-night, 5% up to it) and ₹' + f(HALL) + ' for a hall. None is a block quote.');
  function matchTent(target, gst) { var lo = 2000, hi = 20000; for (var i = 0; i < 40; i++) { var mid = (lo + hi) / 2; if (hiredWeek(mid, 0, 1800, GUESTS, gst, HALL).gp > target) lo = mid; else hi = mid; } return lo; }
  var mH = matchTent(W_HOUSE.gp, 0.18), mB18 = matchTent(W_BETTER.gp, 0.18), mB5 = matchTent(W_BETTER.gp, 0.05);
  var mB = mB18 > 7500 ? mB18 : mB5 < 7500 ? mB5 : 7500;      // the tax steps up at ₹7,500, and the match sits on the step
  console.log('A tented stay leaves what the borrowed house leaves at ₹' + f(Math.round(mH / 100) * 100) + ' a tent-night for two with all meals, before tax, in 2028 money: about ₹' +
    f(Math.round(mH / UP / 100) * 100) + ' at today\'s prices, ₹' + f(Math.round(mH / UP * 1.18 / 100) * 100) + ' with tax. It leaves what the house on better terms leaves at about ₹' +
    f(Math.round(mB / 100) * 100) + ' in 2028 money, the line up to which GST is 5%: about ₹' + f(Math.round(mB / UP / 100) * 100) + ' at today\'s prices.');

  h('2. What a camp of twelve tents costs to build and to carry [E] (₹ lakh)');
  head(['Tier', 'A tent, set up, with bath', 'Twelve tents', 'Shared parts', 'In all', 'A tent, in all', 'Fixed costs a season', 'Written off a year (' + LIFE + ' years)', 'Interest a year', 'Carried a year']);
  Object.keys(CAMPS).forEach(function (k) { var c = CAMPS[k], cx = capex(c);
    console.log(row([c.name, f(c.perTent, 1), f(TENTS * c.perTent, 1), f(c.common, 1), f(cx, 1), f(cx / TENTS, 1), f(c.fixed, 1), f(cx / LIFE, 1), f(INTEREST * cx / 2, 1), f(burden(c), 1)])); });
  console.log('\nFor contrast, on file: a leased house refitted ₹120 lakh; the garden-cottage basecamp ₹420 lakh (range 350 to 550); the six-tent moving camp of 2026 ₹70 lakh (44 to 93).');
  console.log('No operating partner is in these figures. A camp of our own needs one: ₹20 to 30 lakh a year, or a share.');

  h('3. How many full weeks a year before a camp of our own beats a borrowed bed (weeks of twenty at US$1,800)');
  head(['Tier', 'The week leaves, in the camp', 'Carried a year', 'Against the borrowed house', 'The house, with the partner\'s fee off the rooms', 'The house on better terms', 'A tented stay, middle price', 'A tented stay, lower price']);
  var others = [W_HOUSE, houseNoFee(1800), W_BETTER, stayWeek(STAY_MID, 1800), stayWeek(STAY_LOW, 1800)];
  Object.keys(CAMPS).forEach(function (k) { var c = CAMPS[k], w = campWeek(c, 1800), bd = burden(c);
    var n = function (other) { var d = w.gp - other.gp; if (d <= 0) return 'never'; var x = Math.ceil(bd / d); return x > 18 ? x + ' (more than a season holds)' : String(x); };
    console.log(row([c.name.split(':')[0], f(w.gp, 2), f(bd, 1)].concat(others.map(n)))); });
  console.log('\nOpen canvas gives about 150 nights here, mid-October to mid-March. Allowing for late rain, festivals and gaps, plan on 16 to 18 weeks of six nights; 21 is the calendar\'s ceiling.');

  h('4. The year (₹ lakh, 2028 prices): owner\'s income before company tax, weeks at US$1,800');
  head(['Weeks a year', 'Guests a week', 'The company', 'Borrowed house', 'House, better terms', 'Tented stay, upper', 'Tented stay, middle', 'Tented stay, lower', 'Own camp, plain', 'Own camp, quiet comfort', 'Own camp, tent-city standard']);
  [[6, 20, 0], [11, 20, 0], [11, 16, 0], [14, 20, 0], [14, 16, 0], [16, 20, 0], [16, 20, 2], [18, 20, 2], [18, 16, 2], [18, 20, 1]].forEach(function (p) { var n = p[0], g = p[1], co = p[2] === 1 ? HOSTED : p[2] === 2 ? CONVENER : V.LEAN;
    var cells = [String(n), String(g), p[2] === 1 ? 'a hosted team (' + f(HOSTED) + '), the founder a few weeks' : p[2] === 2 ? 'lean with one convener (' + f(CONVENER, 1) + '), the founder eleven weeks' : 'lean (' + f(V.LEAN, 1) + '), the founder in the room about ' + (n * 7) + ' days',
      f(n * houseWeek(1800, g).gp - co), f(n * V.week({ heads: g, o: V.BETTER.o }, 1800).gp - co),
      f(n * stayWeek(STAY_HIGH, 1800, g).gp - co), f(n * stayWeek(STAY_MID, 1800, g).gp - co), f(n * stayWeek(STAY_LOW, 1800, g).gp - co)];
    Object.keys(CAMPS).forEach(function (k) { cells.push(f(ownYear(CAMPS[k], n, 1800, g, co))); });
    console.log(row(cells)); });
  console.log('\nThe camp columns carry the camp\'s fixed costs, a fifth of its build and interest each year, and no operating partner (₹20 to 30 lakh a year, or a share). The founder has offered about 75 days a year in the room, which is eleven weeks; past that someone else holds the room.');

  h('5. A lower price: what the year leaves the owner (₹ lakh, lean company, weeks of twenty)');
  head(['Price a head', 'Weeks', 'Guests a year', 'Borrowed house', 'Tented stay, middle', 'Tented stay, lower', 'Own camp, plain', 'Own camp, quiet comfort']);
  [[1800, 11], [1800, 16], [1500, 11], [1500, 16], [1200, 11], [1200, 16]].forEach(function (p) { var usd = p[0], n = p[1];
    console.log(row(['US$' + f(usd), String(n), f(n * 20), f(n * houseWeek(usd).gp - V.LEAN), f(n * stayWeek(STAY_MID, usd).gp - V.LEAN), f(n * stayWeek(STAY_LOW, usd).gp - V.LEAN),
      f(ownYear(CAMPS.plain, n, usd)), f(ownYear(CAMPS.comfort, n, usd))])); });
  console.log('\nThe price at which a year of sixteen full weeks leaves the owner nothing, lean company: borrowed house US$' +
    f(breakEvenUsd(function (u) { return 16 * houseWeek(u).gp - V.LEAN; })) + '; the house on better terms US$' + f(breakEvenUsd(function (u) { return 16 * V.week(V.BETTER, u).gp - V.LEAN; })) + '; own camp, plain US$' + f(breakEvenUsd(function (u) { return ownYear(CAMPS.plain, 16, u); })) +
    '; own camp, quiet comfort US$' + f(breakEvenUsd(function (u) { return ownYear(CAMPS.comfort, 16, u); })) + '.');

  h('6. Tents hired from an event firm [E]: a week of twenty at US$1,800 (₹ lakh left by each week)');
  head(['Case', 'A tent-night used', 'Meals and site a head', 'A head-night in all', 'Left by each week', 'Against the borrowed house']);
  HIRED.forEach(function (c) { var w = hiredWeek(c.tent, c.meals, 1800, GUESTS, 0.18);
    console.log(row([c.name, '₹' + f(c.tent), c.meals ? '₹' + f(c.meals) : 'in the price', '₹' + f(c.tent / 2 + (c.meals || 0)), f(w.gp, 2), f(w.gp - W_HOUSE.gp, 2)])); });
  console.log('\nNo listing says whether baths, water, power, furniture, crew or freight are in the day rate.');

  h('7. Four tents beside a borrowed house: the week grows from twenty guests to twenty-eight [E]');
  head(['Case', 'Guests', 'Revenue', 'Cost', 'Left by the week', 'More than the week of twenty']);
  BESIDE.forEach(function (c) { var w = besideWeek(c);
    console.log(row([c.name, String(GUESTS + c.extra), f(w.rev, 2), f(w.cost, 2), f(w.gp, 2), f(w.gp - W_HOUSE.gp, 2)])); });
  console.log('\nMoney put in: ₹' + f(BESIDE_CAPEX) + ' lakh, written off over three seasons across ' + BESIDE_WEEKS + ' weeks a year, with ₹' + BESIDE_PITCH + ' lakh a season to strike, store and pitch. The house is paid ₹' +
    f(BESIDE_SERVICE) + ' a head-night for meals, water, power and the ground. A second practice teacher is paid above 24 guests.');

  h('8. If the weeks do not come: a thin year (₹ lakh, owner\'s income, lean company)');
  head(['The year', 'Borrowed house', 'Tented stay, middle', 'Own camp, plain', 'Own camp, quiet comfort']);
  [[4, 16, 'Four weeks of 16'], [6, 16, 'Six weeks of 16'], [6, 20, 'Six weeks of 20'], [8, 18, 'Eight weeks of 18'], [11, 18, 'Eleven weeks of 18']].forEach(function (p) {
    console.log(row([p[2], f(p[0] * houseWeek(1800, p[1]).gp - V.LEAN), f(p[0] * stayWeek(STAY_MID, 1800, p[1]).gp - V.LEAN), f(ownYear(CAMPS.plain, p[0], 1800, p[1])), f(ownYear(CAMPS.comfort, p[0], 1800, p[1]))])); });

  h('9. What a tent-night costs in a camp of our own, by how much it is used (₹, two guests, with their meals; the camp\'s yearly cost spread over the ten tents that are sold)');
  head(['Weeks a year', 'Nights used a tent', 'Share of the year', 'Plain', 'Quiet comfort', 'Tent-city standard']);
  [6, 11, 14, 16, 18].forEach(function (n) { var nights = n * NIGHTS, cells = [String(n), String(nights), Math.round(nights / 365 * 100) + '%'];
    Object.keys(CAMPS).forEach(function (k) { var c = CAMPS[k]; cells.push('₹' + f((GUESTS + 2) * NIGHTS * c.v / (SOLD * NIGHTS) + burden(c) * LAKH / SOLD / nights)); });
    console.log(row(cells)); });
  var houseBeds = (campWeek({ v: 0 }, 1800).gp - W_HOUSE.gp) * LAKH / (SOLD * NIGHTS);
  console.log('\nLike for like, a sold room for two in the borrowed house costs us ₹' + f(Math.round(houseBeds / 100) * 100) + ' a night: the room and meals with tax, the rooms of the host, the scholar and the staff, and the partner\'s fee on all of it. The region sells a tent for two with a bath at about ₹5,000 to 9,500 a night today. The Kutch camp that worked filled about 83 nights a tent in a four-month season; the listed operator puts break-even at 30 to 40% of the whole year.');

  h('10. Our own camp let to others at weekends [E] (₹ lakh a season)');
  head(['Case', 'Tent-nights sold', 'Price a tent-night with meals', 'Left a tent-night', 'Added in the season']);
  [[0.4, 7000], [0.6, 8000], [0.6, 9500]].forEach(function (p) { var sold = Math.round(18 * 2 * TENTS * p[0]);
    var left = p[1] * (1 - 0.18) - 2 * 1300 - 700;      // a booking site takes 18%; food at the region's standard ₹1,300 a head; extra hands and wear ₹700
    console.log(row([Math.round(p[0] * 100) + '% of 18 weekends, twelve tents, two nights', String(sold), '₹' + f(p[1]), '₹' + f(left), f(sold * left / LAKH, 1)])); });
  console.log('\nThe region\'s price for a tent is low, so weekends add little, and they bring a lodge trade with its own selling, changeovers and wear.');

  h('11. A camp of eight tents, the most a farm\'s registration allows: twelve guests, the host and the scholar (₹ lakh)');
  head(['Case', 'Money put in', 'Carried a year', 'The week leaves', 'Owner\'s income, eleven weeks', 'Sixteen weeks']);
  [[1800, 12, 'Twelve guests sharing at US$1,800'], [2300, 12, 'Twelve guests at US$2,300'], [1800, 16, 'Sixteen guests at US$1,800, the host and the scholar in the farmhouse']].forEach(function (p) { var w = campWeek(FARM, p[0], p[1]);
    console.log(row([p[2], f(capex(FARM), 1), f(burden(FARM), 1), f(w.gp, 2), f(ownYear(FARM, 11, p[0], p[1])), f(ownYear(FARM, 16, p[0], p[1]))])); });
  console.log('\nTwelve tents are over a farm\'s limit of eight units. Ten or more fixed tents fall under the state\'s tented-accommodation class, which has its own conditions and a capital support of 15% paid over five years (not counted above).');
}

if (require.main === module) print();
module.exports = { CAMPS: CAMPS, FARM: FARM, STAYS: STAYS, campWeek: campWeek, stayWeek: stayWeek, hiredWeek: hiredWeek, besideWeek: besideWeek, capex: capex, burden: burden, ownYear: ownYear };
