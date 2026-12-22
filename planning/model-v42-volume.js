/* A what-if on model v4.2 (revision D), 20 Dec 2026: a lower price and more volume.
   Not a new model. It reuses the cost lines and the unit function of planning/model-v42.js and changes only what a
   cheaper, larger week changes: who shares a room, the kind of house, how guests arrive, how many voices, the group size,
   the price, and how the week is sold. Everything is at 2028 prices, before GST, on the thin terms of revision D
   (a licensed partner takes 15% of the ground cost, with 18% GST on that fee as a cost).
   Marks: every rate below that differs from model v4.2 is an estimate [E] until a house or a partner quotes it.
   Revision 2 (after the independent check, research/volume/05-check.md): the founder and the scholar each sleep in a room
   alone for six nights in every hosted week (12 room-nights, not 9), in the plain house too; sundries are the same in both
   houses; transfers for twenty guests who land at different hours are ₹1.3 lakh; a leader's own room is bought; a fair lean
   company (₹67.5 lakh of fixed costs) stands beside the smallest one; section 11 reads the year at the founder's own days.
   Revision 3 (after the second pass of the check): the programme sold by the day now carries a shuttle each day between
   the houses and the hall, meals for our own people, and a second practice teacher above 24 guests; the guest's whole
   cost is shown with 18% GST on our fee and with a room alone.
   Run: node planning/model-v42-volume.js            (plain)
        node planning/model-v42-volume.js --md       (markdown)                                                        */

var M = require('./model-v42.js');
var ext = M.ext, LAKH = 1e5, FX = 88;
var md = process.argv.indexOf('--md') >= 0;

/* ---- the designs of a week (six nights) ---- */
var SINGLE = 8700;                      // a head-night, room alone with meals: the written week of slow-build/10 (not quoted)
var TWIN = Math.round(SINGLE * 17000 / 2 / 13500 / 10) * 10;   // a head-night sharing: model v4.0's own ratio (a couple's room ₹17,000
                                        //   against ₹13,500 alone), so 63% of the single rate = ₹5,480
var SIMPLE = 3800;                      // [E] a head-night sharing, with meals, in a plain clean house or farm stay (to be replaced by quotes)
var SIMPLE_ALONE = Math.round(SIMPLE * SINGLE / TWIN / 10) * 10;   // a room alone in the plain house, at the same ratio = ₹6,030
var OWN = 12;                           // room-nights alone bought for people who do not pay: the founder (6) and the scholar in residence (6)
var X_GOOD = Math.round(OWN * SINGLE / TWIN), X_PLAIN = Math.round(OWN * SIMPLE_ALONE / SIMPLE);   // the same, in head-nights at the sharing rate

function thin(o) { return ext(ext(M.BASE, M.TERMS), o || {}); }

var DESIGNS = {
  asCosted: { name: 'As costed: 14 guests, rooms alone, four voices, named drivers',
    heads: 14, leaderRoom: 6, o: thin({ gwRoom: SINGLE }) },
  shared: { name: 'Shared: 20 guests two to a room in the same house, a scholar in residence, coach transfers',
    heads: 20, leaderRoom: Math.round(6 * SINGLE / TWIN), o: thin({ gwRoom: TWIN, gwCouples: 1, gwExtraRooms: X_GOOD, gwVoices: 90000,
      gwTravel: 130000, gwPerHead: 4000, guides: 3 }) },
  shared24: { name: 'Shared, 24 guests (the same house full)',
    heads: 24, leaderRoom: Math.round(6 * SINGLE / TWIN), o: thin({ gwRoom: TWIN, gwCouples: 1, gwExtraRooms: X_GOOD, gwVoices: 90000,
      gwTravel: 150000, gwPerHead: 4000, guides: 3 }) },
  simple: { name: 'Plain house: 20 guests sharing in a simple house (5% GST on rooms), a scholar in residence, coach',
    heads: 20, leaderRoom: Math.round(6 * SIMPLE_ALONE / SIMPLE), o: thin({ gwRoom: SIMPLE, gwCouples: 1, gwExtraRooms: X_PLAIN, gwVoices: 90000,
      gwTravel: 130000, gwPerHead: 4000, guides: 3, gstRooms: 0.05, staffRoom: 2500 }) }
};

function week(d, usd, sell, fees) {
  var o = ext(d.o, { gwUsd: usd, gwOwnMkt: sell == null ? 0.15 : sell, gwFees: fees == null ? 0.035 : fees });
  var L = M.gathering(o, d.heads, 'own');
  var u = M.unit(o, L, 0, o.houseRent, 0.15);
  return { rev: u.rev, cost: u.cost, gp: u.gp, gm: u.gm, perHead: u.gp * LAKH / d.heads };
}
function leaderWeek(d, usdNet) {
  var o = ext(d.o, { gwLeaderNet: usdNet });
  var L = M.gathering(o, d.heads, 'leader');
  L.extraRooms = d.leaderRoom || 0;              // the leader's own room for six nights: venues abroad give it free, we buy it
  var u = M.unit(o, L, 0, o.houseRent, 0.15);
  return { rev: u.rev, cost: u.cost, gp: u.gp, gm: u.gm, perHead: u.gp * LAKH / d.heads };
}
/* the price at which a week leaves nothing: bisection on the price */
function breakEven(d, sell) {
  var lo = 200, hi = 6000;
  for (var i = 0; i < 40; i++) { var mid = (lo + hi) / 2; if (week(d, mid, sell).gp > 0) hi = mid; else lo = mid; }
  return Math.round(hi / 10) * 10;
}

/* ---- a short stay for guests who live in India: three nights, Thursday to Sunday ---- */
function shortStay(heads, headNight, room, sell, gstRooms) {
  var o = thin({ acHeads: heads, acNights: 3, acHeadNight: headNight, pvRoom: room, acVoices: 45000, acExtraRooms: 5,
    acSell: sell == null ? 0.15 : sell, pvFees: 0.02, guides: 3, perGuest: 2000, coach: 0, gstRooms: gstRooms == null ? 0.18 : gstRooms,
    staffRoom: room <= SIMPLE ? 2500 : 5000 });
  var L = M.accountStay(o);
  var u = M.unit(o, L, 0, o.houseRent, 0.15);
  return { rev: u.rev, cost: u.cost, gp: u.gp, gm: u.gm, perHead: u.gp * LAKH / heads };
}

/* ---- a mature year, at 2028 prices and wages (₹ lakh). Not a forecast of when. ---- */
var OVER = 50;                                   // model v4.2's overheads in 2032, at 2028 prices: site and letter 10, travel 8, admin 22, tech 8, ledger 2
var PEOPLE = {                                   // 2028 wages, from model v4.2's thin team
  hosted: { name: 'two conveners who hold the room in the founder\'s place (25 each), two hosts (8), two for guests (12), an operations lead (15), accounts (7)', cost: 2 * 25 + 2 * 8 + 2 * 12 + 15 + 7 },
  founderHosts: { name: 'the founder holds the room; two hosts, one for guests, an operations lead, accounts', cost: 2 * 8 + 12 + 15 + 7 },
  house: { name: 'the house for other people\'s weeks: an operations lead, one for leaders and guests, half an accounts post', cost: 15 + 12 + 3.5 }
};

function f(x, d) { return M.f(x, d); }
function row(cells) { return md ? '| ' + cells.join(' | ') + ' |' : cells.join('  ·  '); }
function head(cells) { console.log(row(cells)); if (md) console.log('|' + cells.map(function () { return '---'; }).join('|') + '|'); }

/* ---- shared by the tables below and by planning/model-v42-tents.js ---- */
var S = DESIGNS.shared, S24 = DESIGNS.shared24, P = DESIGNS.simple, A = DESIGNS.asCosted;
var BETTER = { heads: 20, o: ext(S.o, { gwRoom: 4500, gwExtraRooms: Math.round(OWN * SINGLE / 4500), gstRooms: 0.05 }) };   // a midweek block, rooms billed apart from meals
var FH = PEOPLE.founderHosts.cost + OVER, HO = PEOPLE.hosted.cost + OVER, HS = PEOPLE.house.cost + OVER;
var SMALLEST = 8 + 12 + 3.5 + 27;                // the smallest year: one host, one for guests, half an accounts post; model v4.2's overheads of 2029 (27),
                                                 //   a year in which that model ran four gatherings. Too kind for 11 weeks and more (the check, 05)
var LEAN = 1.5 * 8 + 12 + 3.5 + 40;              // a fair lean year: one and a half hosts, one for guests, half an accounts post; overheads of 2030 (40)

function print() {
console.log((md ? '## ' : '') + '1. One week at each price (₹ lakh a week, 2028 prices; sold to strangers at 15% of the price)\n');
console.log('Room rates a head-night with meals: alone ₹' + SINGLE + ', sharing ₹' + TWIN + ', plain house sharing ₹' + SIMPLE + ' [E].\n');
head(['Design', 'Price a head', 'Revenue', 'Cost', 'Left', 'Left a head (₹)', 'Margin']);
[['asCosted', [3000, 2500, 2000]], ['shared', [2000, 1800, 1500, 1200]], ['shared24', [1800, 1500, 1200]], ['simple', [1500, 1200, 1000, 800]]]
  .forEach(function (p) { p[1].forEach(function (usd) { var d = DESIGNS[p[0]], w = week(d, usd);
    console.log(row([d.name, 'US$' + usd + ' (₹' + f(usd * FX / LAKH, 2) + ' lakh)', f(w.rev, 2), f(w.cost, 2), f(w.gp, 2), f(w.perHead), Math.round(w.gm * 100) + '%'])); }); });

console.log('\n' + (md ? '## ' : '') + '2. The price at which a week leaves nothing\n');
head(['Design', 'Sold at 15%', 'Sold at 10%', 'Sold at 20% (a marketplace)']);
Object.keys(DESIGNS).forEach(function (k) { var d = DESIGNS[k];
  console.log(row([d.name, 'US$' + breakEven(d, 0.15), 'US$' + breakEven(d, 0.10), 'US$' + breakEven(d, 0.20)])); });

console.log('\n' + (md ? '## ' : '') + '3. A leader\'s week: the leader brings the group and is the content (no voices, no selling cost)\n');
head(['Design', 'The leader pays, a head, net', 'Revenue', 'Cost', 'Left', 'Left a head (₹)', 'Margin']);
[['asCosted', [2000, 1700]], ['shared', [1500, 1200, 1000]], ['shared24', [1200, 1000]], ['simple', [1000, 800, 650]]]
  .forEach(function (p) { p[1].forEach(function (usd) { var d = DESIGNS[p[0]], w = leaderWeek(d, usd);
    console.log(row([d.name, 'US$' + usd, f(w.rev, 2), f(w.cost, 2), f(w.gp, 2), f(w.perHead), Math.round(w.gm * 100) + '%'])); }); });

console.log('\n' + (md ? '## ' : '') + '4. A short stay for guests who live in India: 20 guests, three nights, sharing, one voice\n');
head(['House', 'Price a head (three nights)', 'Revenue', 'Cost', 'Left', 'Left a head (₹)', 'Margin']);
[[TWIN, 0.18, 'The same house, sharing', [45000, 36000, 30000]], [SIMPLE, 0.05, 'A plain house, sharing', [30000, 24000, 18000]]]
  .forEach(function (p) { p[3].forEach(function (price) { var w = shortStay(20, price / 3, p[0], 0.15, p[1]);
    console.log(row([p[2], '₹' + f(price), f(w.rev, 2), f(w.cost, 2), f(w.gp, 2), f(w.perHead), Math.round(w.gm * 100) + '%'])); }); });

console.log('\n' + (md ? '## ' : '') + '5. A mature year (₹ lakh, 2028 prices and wages). Overheads ' + OVER + ' in every row.\n');
head(['Shape', 'What is sold in the year', 'Guests', 'Left by the departures', 'People', 'Owner\'s income', 'The founder in the room']);
function year(name, parts, people, founder) {
  var gp = 0, guests = 0, what = [];
  parts.forEach(function (p) { gp += p.n * p.w.gp; guests += p.n * p.heads; what.push(p.n + ' × ' + p.label); });
  console.log(row([name, what.join('; '), f(guests), f(gp), f(people.cost, 1), f(gp - people.cost - OVER), founder]));
}
year('The week as costed, for contrast', [{ n: 10, heads: 14, w: week(A, 3000, 0.10), label: 'weeks of 14 at US$3,000' }], PEOPLE.founderHosts, 'about 70 days');
year('Shared weeks, the founder hosts', [{ n: 10, heads: 20, w: week(S, 1500), label: 'weeks of 20 at US$1,500' }], PEOPLE.founderHosts, 'about 70 days');
year('Shared weeks through a cool season', [{ n: 20, heads: 20, w: week(S, 1500), label: 'weeks of 20 at US$1,500' }], PEOPLE.hosted, 'a few weeks');
year('The same at US$1,800', [{ n: 20, heads: 20, w: week(S, 1800), label: 'weeks of 20 at US$1,800' }], PEOPLE.hosted, 'a few weeks');
year('The same, weeks of 24', [{ n: 20, heads: 24, w: week(S24, 1500), label: 'weeks of 24 at US$1,500' }], PEOPLE.hosted, 'a few weeks');
year('A house most of the year', [{ n: 16, heads: 20, w: week(S, 1500), label: 'weeks of 20 at US$1,500' },
  { n: 30, heads: 20, w: shortStay(20, 12000, TWIN), label: 'short stays of 20 at ₹36,000' }], PEOPLE.hosted, 'a few weeks');
year('The same, half the weeks brought by leaders', [{ n: 8, heads: 20, w: week(S, 1500), label: 'own weeks at US$1,500' },
  { n: 12, heads: 20, w: leaderWeek(S, 1200), label: 'leaders\' weeks at US$1,200 net' },
  { n: 30, heads: 20, w: shortStay(20, 12000, TWIN), label: 'short stays at ₹36,000' }], PEOPLE.hosted, 'a few weeks');
year('The house for other people\'s weeks', [{ n: 24, heads: 20, w: leaderWeek(S, 1200), label: 'leaders\' weeks at US$1,200 net' }], PEOPLE.house, 'none');
year('The same, in a plain house', [{ n: 24, heads: 20, w: leaderWeek(P, 800), label: 'leaders\' weeks at US$800 net' }], PEOPLE.house, 'none');
year('A plain house most of the year', [{ n: 16, heads: 20, w: week(P, 1000), label: 'weeks of 20 at US$1,000' },
  { n: 30, heads: 20, w: shortStay(20, 8000, SIMPLE, 0.15, 0.05), label: 'short stays of 20 at ₹24,000' }], PEOPLE.hosted, 'a few weeks');

console.log('\n' + (md ? '## ' : '') + '6. What it takes: departures a year for an owner\'s income of ₹25, 50 and 75 lakh (2028 prices)\n');
head(['What is sold', 'Left a departure', 'Fixed costs a year', 'For ₹25 lakh', 'For ₹50 lakh', 'For ₹75 lakh', 'Guests at ₹50 lakh']);
function takes(label, w, heads, fixed, note) {
  var n = function (t) { return w.gp > 0 ? Math.ceil((t + fixed) / w.gp) : null; };
  var c = function (t) { var x = n(t); return x == null ? 'never' : (x > 40 ? x + ' (more than a year holds)' : String(x)); };
  console.log(row([label, f(w.gp, 2), f(fixed, 1) + ' (' + note + ')', c(25), c(50), c(75), n(50) == null ? '–' : f(n(50) * heads)]));
}
takes('The week as costed: 14 at US$3,000, own list at 10%', week(A, 3000, 0.10), 14, FH, 'the founder hosts');
takes('Shared week: 20 at US$1,800', week(S, 1800), 20, FH, 'the founder hosts');
takes('Shared week: 20 at US$1,800', week(S, 1800), 20, LEAN, 'the founder hosts, a lean company');
takes('Shared week: 20 at US$1,800', week(S, 1800), 20, SMALLEST, 'the founder hosts, the smallest company');
takes('Shared week: 18 come at US$1,800', week({ heads: 18, o: S.o }, 1800), 18, LEAN, 'the founder hosts, a lean company');
takes('Shared week, better terms: a midweek block at ₹4,500 and 5% GST', week(BETTER, 1800), 20, LEAN, 'the founder hosts, a lean company');
takes('Shared week: 20 at US$1,800', week(S, 1800), 20, HO, 'conveners host');
takes('Shared week: 20 at US$1,500', week(S, 1500), 20, FH, 'the founder hosts');
takes('Shared week: 20 at US$1,500', week(S, 1500), 20, LEAN, 'the founder hosts, a lean company');
takes('Plain house: 20 at US$1,200', week(P, 1200), 20, FH, 'the founder hosts');
takes('A leader\'s week: 20 at US$1,500 net', leaderWeek(S, 1500), 20, HS, 'no host of ours');
takes('A leader\'s week: 20 at US$1,200 net', leaderWeek(S, 1200), 20, HS, 'no host of ours');
takes('A leader\'s week: 20 at US$1,000 net', leaderWeek(S, 1000), 20, HS, 'no host of ours');
takes('A leader\'s week in a plain house: 20 at US$800 net', leaderWeek(P, 800), 20, HS, 'no host of ours');

console.log('\n' + (md ? '## ' : '') + '7. What moves one shared week of 20 at US$1,800 (₹ lakh left; ' + f(week(S, 1800).gp, 2) + ' as it stands)\n');
head(['Change', 'Left']);
function sens(label, o2, heads, sell) { var d = { heads: heads || 20, o: ext(S.o, o2 || {}) }; console.log(row([label, f(week(d, 1800, sell).gp, 2)])); }
sens('Rooms at 5% GST (each room billed at ₹7,500 or less)', { gstRooms: 0.05 });
sens('Rooms sharing at ₹4,500 a head-night (a midweek block)', { gwRoom: 4500, gwExtraRooms: Math.round(OWN * SINGLE / 4500) });
sens('Both: a midweek block at ₹4,500 and 5% GST', { gwRoom: 4500, gwExtraRooms: Math.round(OWN * SINGLE / 4500), gstRooms: 0.05 });
sens('Rooms sharing at ₹6,500 a head-night', { gwRoom: 6500, gwExtraRooms: Math.round(OWN * SINGLE / 6500) });
sens('Sold through a marketplace at 20%', null, 20, 0.20);
sens('Sold from our own list at 10%', null, 20, 0.10);
sens('18 guests come, not 20', null, 18);
sens('16 guests come, not 20', null, 16);
sens('14 guests come, not 20', null, 14);
sens('A named scholar at ₹2 lakh for the week, not ₹90,000', { gwVoices: 200000 });
sens('Transfers as first costed for a coach (₹1 lakh)', { gwTravel: 100000 });
sens('The partner\'s fee on everything but the rooms', { groundNoRooms: true });
sens('Four voices as first costed (₹1.2 lakh)', { gwVoices: 120000 });
sens('Four in five share; one in five pays US$400 more for a room alone and costs it', { gwCouples: 1 + 0.2 * 400 / 1800, gwRoom: Math.round(0.8 * TWIN + 0.2 * SINGLE) });
console.log('\n' + (md ? '## ' : '') + '8. Two prices in one week, and one large gathering a year [E]\n');
head(['Case', 'Guests', 'Revenue', 'Cost', 'Left', 'Left a head (₹)', 'Margin']);
(function () {
  // 14 guests from abroad at US$1,800 and 6 who live in India at ₹90,000, all sharing: the same week of 20
  var avg = (14 * 1800 * FX + 6 * 90000) / 20 / FX, w = week(S, avg);
  console.log(row(['Shared week: 14 from abroad at US$1,800, 6 living in India at ₹90,000 (average US$' + f(avg) + ')', '20', f(w.rev, 2), f(w.cost, 2), f(w.gp, 2), f(w.perHead), Math.round(w.gm * 100) + '%']));
  var avg2 = (12 * 1800 * FX + 4 * 2300 * FX + 4 * 90000) / 20 / FX;
  var d2 = { heads: 20, o: ext(S.o, { gwRoom: Math.round(0.8 * TWIN + 0.2 * SINGLE) }) }, w2 = week(d2, avg2);
  console.log(row(['Three beds: 12 sharing at US$1,800, 4 alone at US$2,300, 4 living in India at ₹90,000', '20', f(w2.rev, 2), f(w2.cost, 2), f(w2.gp, 2), f(w2.perHead), Math.round(w2.gm * 100) + '%']));
  // one large gathering: four nights, Sunday to Thursday, a small resort taken whole midweek; ten voices; a hired crew for the days
  function big(heads, avgInr, sponsor) {
    var o = thin({ guides: Math.ceil(heads / 8), teacher: 16000, staffRooms: 6, perGuest: 3000 });
    var L = { heads: heads, nights: 4, takings: heads * avgInr, room: TWIN, travel: Math.ceil(heads / 30) * 2 * 35000 + 60000,
      perHead: 3000, extra: 10 * 30000 + 300000, extraRooms: Math.round((10 * 2 + 6 * 4) * SINGLE / TWIN), fees: 0.03, sell: 0.15 };
    var u = M.unit(o, L, 0, o.houseRent, 0.15), sp = (sponsor || 0) * 0.7;        // named support, three tenths spent on serving it
    console.log(row(['One gathering of ' + heads + ', four nights, average ₹' + f(avgInr) + ' a head' + (sponsor ? ', with ₹' + sponsor + ' lakh of named support' : ''),
      String(heads), f(u.rev + (sponsor || 0), 2), f(u.cost + (sponsor || 0) * 0.3, 2), f(u.gp + sp, 2), f((u.gp + sp) * LAKH / heads), Math.round((u.gp + sp) / (u.rev + (sponsor || 0)) * 100) + '%']));
  }
  big(60, 70000); big(60, 90000); big(100, 70000); big(100, 90000); big(100, 90000, 15);
})();
console.log('\n' + (md ? '## ' : '') + '9. A Day for guests who live in India, the founding week at a lower price, and where a leader\'s week leaves nothing\n');
head(['Case', 'Revenue', 'Cost', 'Left']);
(function () {
  function day(heads, price) {                   // one coach from the city, a practice teacher, guides, lunch and tea, one voice
    var o = thin({ guides: 3 });
    var L = { heads: heads, nights: 0, takings: heads * price, room: 0, travel: 35000, perHead: 1500, extra: 30000, fees: 0.02, sell: 0.15 };
    var u = M.unit(o, L, 0, o.houseRent, 0.15);
    console.log(row(['A Day: ' + heads + ' guests at ₹' + f(price), f(u.rev, 2), f(u.cost, 2), f(u.gp, 2)]));
  }
  day(25, 6000); day(25, 7500); day(35, 6000);
  [[S, 'shared', 20, 1500], [S, 'shared', 17, 1500], [S, 'shared', 16, 1500], [S, 'shared', 16, 1800], [S, 'shared', 12, 1800], [P, 'plain house', 16, 1200]].forEach(function (c) {
    var w = week({ heads: c[2], o: c[0].o }, c[3], 0);
    console.log(row(['The founding week, ' + c[1] + ': ' + c[2] + ' guests at US$' + f(c[3]) + ', filled by introduction (no selling cost)', f(w.rev, 2), f(w.cost, 2), f(w.gp, 2)]));
  });
  [[S, 'the same house, sharing'], [P, 'a plain house']].forEach(function (c) {
    var lo = 200, hi = 3000; for (var i = 0; i < 40; i++) { var mid = (lo + hi) / 2; if (leaderWeek(c[0], mid).gp > 0) hi = mid; else lo = mid; }
    console.log(row(['A leader\'s week of 20 leaves nothing at US$' + f(Math.round(hi / 10) * 10) + ' a head net, in ' + c[1], '–', '–', '0']));
  });
  console.log('\nA bed for six nights, sharing, with meals and tax: ₹' + f(6 * TWIN * 1.18) + ' (US$' + f(6 * TWIN * 1.18 / FX) + ') in the same house; ₹' +
    f(6 * SIMPLE * 1.05) + ' (US$' + f(6 * SIMPLE * 1.05 / FX) + ') in a plain house.');
})();
console.log('\n' + (md ? '## ' : '') + '10. Sell the days, not the nights [E]: a five-night programme; each guest books a bed with a listed house in the valley and pays that house\n');
console.log('Ours: the sit, the walks, lunch and dinner at one table, the evening conversations, a hall, a coach from the city. Not ours: the bed and breakfast.');
console.log('So no room money passes through our books: no GST on rooms as a cost, and no partner\'s fee, selling cost, card fee or share charged on it.\n');
var BED = 3500, BED_ALONE = 6000, SHUTTLE = 12500;   // [E] a shared bed and a room alone in a listed house, a night; a local coach for a day
head(['Case', 'Guests', 'Our revenue', 'Cost', 'Left', 'Left a head (₹)', 'Margin', 'The guest pays in all, a shared bed at ₹' + BED + ' a night', 'The same with 18% GST on our fee', 'With GST and a room alone at ₹' + BED_ALONE]);
function days(heads, dayFee, sell, label, quiet) {
  var nights = 5, guides = Math.ceil(heads / 8), o = thin({ guides: guides, table: 0 });
  var ours = guides + 5;                                         // our own people at the table: guides, a teacher, the scholar, the host, two staff
  var ourRooms = (5 + 5) * SINGLE * 1.18;                       // the host and the scholar in residence, five nights each, bought by us
  var L = { heads: heads, nights: nights, takings: heads * nights * dayFee, room: 0,
    travel: Math.ceil(heads / 30) * 2 * 35000 + 30000             // coaches both ways from the city and a van on call
      + Math.ceil(heads / 20) * (nights + 1) * SHUTTLE,           // a shuttle each day between the listed houses and the hall
    perHead: 4000 + nights * 1200,                                // sundries and cover as in the shared week; lunch and dinner at ₹1,200 a day
    extra: 90000 + (nights + 1) * 10000 + ourRooms                // a scholar in residence; a hall by the day; our own two rooms
      + ours * nights * 1200                                      // lunch and dinner for our own people
      + (heads > 24 ? (nights + 1) * o.teacher : 0),              // a second practice teacher by the day above 24 guests
    fees: 0.035, sell: sell == null ? 0.15 : sell };
  var u = M.unit(o, L, 0, o.houseRent, 0.15);
  var all = nights * (dayFee + BED), gst = nights * (dayFee * 1.18 + BED * 1.05), alone = nights * (dayFee * 1.18 + BED_ALONE * 1.05);
  if (!quiet) console.log(row([label || (heads + ' guests at ₹' + f(dayFee) + ' a day (US$' + f(nights * dayFee / FX) + ' for the programme)'), String(heads), f(u.rev, 2), f(u.cost, 2), f(u.gp, 2),
    f(u.gp * LAKH / heads), Math.round(u.gm * 100) + '%', '₹' + f(all) + ' (US$' + f(all / FX) + ')',
    '₹' + f(gst) + ' (US$' + f(gst / FX) + ')', '₹' + f(alone) + ' (₹' + f(alone / nights) + ' a night)']));
  return u;
}
days(30, 8000); days(30, 10000); days(30, 12000); days(30, 14000); days(40, 8000); days(40, 10000); days(40, 12000); days(40, 14000); days(20, 12000); days(20, 14000);
var mixFee = (0.6 * 12300 + 0.4 * 8000);
days(40, Math.round(mixFee), 0.15, '40 guests, two prices: 24 from abroad at US$140 a day, 16 living in India at ₹8,000 a day');
console.log('\nGST: a programme sold without a bed is a service at 18%, which the guest pays on our fee; a tour with a bed is sold on the 5% route. On ₹10,000 a day that is ₹1,800 a day against ₹500.');
console.log('\n' + (md ? '## ' : '') + '11. The year at the founder\'s own days (₹ lakh, 2028 prices and wages; owner\'s income before company tax, with no head teacher and no operating partner on the payroll)\n');
console.log('The founder holds the room. Seven days a week of six nights, so 11 weeks is about 75 days and 14 weeks about 100.\n');
head(['The week', 'Left a week', 'Weeks', 'Smallest company (' + f(SMALLEST, 1) + ')', 'Lean company (' + f(LEAN, 1) + ')', 'The thin team of model v4.2 (' + f(FH, 1) + ')']);
(function () {
  function line(label, w) { [11, 14, 18].forEach(function (n) {
    console.log(row([label, f(w.gp, 2), String(n), f(n * w.gp - SMALLEST), f(n * w.gp - LEAN), f(n * w.gp - FH)])); }); }
  line('Shared, 20 come, US$1,800', week(S, 1800));
  line('Shared, 18 come, US$1,800', week({ heads: 18, o: S.o }, 1800));
  line('Shared, 16 come, US$1,800', week({ heads: 16, o: S.o }, 1800));
  line('Shared, 20 come, US$1,500', week(S, 1500));
  line('Shared, 20 come, US$1,800, better terms (a midweek block at ₹4,500 and 5% GST)', week(BETTER, 1800));
  line('Shared, 20 come, US$1,800, sold from our own list at 10%', week(S, 1800, 0.10));
  line('Plain house, 20 come, US$1,200', week(P, 1200));
  line('Plain house, 20 come, US$1,500', week(P, 1500));
  line('Better terms, 18 come, US$1,800', week({ heads: 18, o: BETTER.o }, 1800));
  line('Better terms, 20 come, US$1,800, sold from our own list at 10%', week(BETTER, 1800, 0.10));
  line('As first costed, for contrast: 14 come, rooms alone, US$3,000', week(A, 3000));
  line('As first costed, 14 come, US$3,000, sold from our own list at 10%', week(A, 3000, 0.10));
  line('Sell the days: 40 come at ₹12,000 a day, five nights (six days of the founder each)', days(40, 12000, 0.15, null, true));
  line('Sell the days: 30 come at ₹12,000 a day, five nights', days(30, 12000, 0.15, null, true));
})();
console.log('\nPeople: hosted = ' + PEOPLE.hosted.name + ' (' + PEOPLE.hosted.cost + '). Founder hosts = ' + PEOPLE.founderHosts.name +
  ' (' + PEOPLE.founderHosts.cost + '). House = ' + PEOPLE.house.name + ' (' + PEOPLE.house.cost + ').');
}

if (require.main === module) print();
module.exports = { M: M, thin: thin, DESIGNS: DESIGNS, week: week, leaderWeek: leaderWeek, SINGLE: SINGLE, TWIN: TWIN, SIMPLE: SIMPLE, OWN: OWN,
  X_GOOD: X_GOOD, BETTER: BETTER, OVER: OVER, PEOPLE: PEOPLE, SMALLEST: SMALLEST, LEAN: LEAN, FH: FH, FX: FX, LAKH: LAKH };
