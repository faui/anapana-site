/* Bhuma model v4.0 CANDIDATE (15 Dec 2026): "a school without walls".
   Not the base case. v3.5 (planning/model-v35.js) stays the base until the founder adopts STRA-26.

   A separate, small, bottom-up model. The business sells one format, the TERM: a dated residential cohort of 10 to 20
   that lives by one routine (a sit at dawn that is never charged for, a long walk, a seminar, the house table, an evening
   with a master), on one subject of the land, taught by a scholar and a trained resident leader. Three buyers:
     the Forest Year   a twelve-month fellowship for late-career Indians abroad: two Term weeks in the hills (January and
                       December), a live seminar each month, a circle of five. Priced in dollars.
     sponsored Terms   a ready-made group (a peer forum, a leadership team, a bank's clients, an alumni batch): three nights, midweek.
     open Terms        the public: four nights, Sunday to Thursday. The showcase, not the engine.
   Plus online seminars and a membership (the recorded Terms). No camp, no basecamp build, no Days, no retail Weekends,
   no First Rope, no made-to-order Journeys. Rooms are bought midweek from partner houses and estates.
   A leased house is a scenario, never the base.

   Money: ₹ lakh unless stated. Inputs in ₹ at 2028 prices; prices rise 6% a year and wages 7% a year (as v3.5).
   EVERY volume and price below is a GUESS until the 2027 tests (decision log §22). Anchors are in
   planning/research/model-search/ (lane numbers in brackets). Lodge costs are before GST: the model assumes the 18% route
   with input credit; under the 5% tour-package route the GST on rooms becomes a cost (a question for the accountant).

   Run: node planning/model-v40.js          (summary and scenarios)
        node planning/model-v40.js --md     (markdown tables)                                                            */

var LAKH = 1e5, START = 2028, N = 5;

var BASE = {
  vol: 1,                 // multiplier on every volume
  lag: 0,                 // years the ramp runs late (1 = each year sells the previous year's plan; 2028 sells half of its plan)
  pre: 27,                // 2027 spend: company, counsel and scouting as v3.5 (17), plus the proof phase (10): the prospectus,
                          //   two Terms written, the dean's first retainer, selling trips. The 2027 tests themselves cost almost nothing.

  /* --- the Forest Year: a twelve-month fellowship, sold abroad --- */
  fyN:      [0, 1, 2, 2, 3],            // cohorts opening each January (the first in January 2029, sold through 2028)
  fySize:   [0, 16, 18, 20, 20],        // fellows a cohort
  fyUsd: 8500, fx: 88,                  // Stanford's late-career year cost about $70,000 (2023); a midlife school in Baja about $4,000 for five days;
                                        //   the Hoffman week $6,200 [lanes 2, 9]. No Indian or diaspora price exists: the first test.
  fyChannel: 0.10, fyChannelShare: 0.5, // alumni chapters and associations take 10% on the half of the seats they bring
  /* --- sponsored Terms: a group that already exists; three nights, midweek --- */
  spN:      [4, 8, 14, 20, 26],         // 2028 = 2 prototypes January to March at the pilot price + 2 after the launch
  spSize:   [11, 12, 12, 13, 13],       // forums are 8 to 10; leadership teams and client groups 12 to 20
  spPrice: 105000,                      // a head: ₹30,000 a day for three and a half days, stay included. IIM Calcutta sells Indian thought in a
                                        //   classroom at about ₹30,000 a day; ISB's five days cost ₹2,25,000 [lanes 5, 9]. No Indian forum-retreat price was found.
  spPilot: 75000,
  /* --- open Terms: the public; four nights, Sunday to Thursday --- */
  opN:      [2, 6, 10, 12, 14],
  opLoad:   [9, 10, 11, 12, 12],        // paying guests (14 places)
  opPrice: 120000,                      // twin share: ₹30,000 a night, the highest Indian price found for learning with a stay [lane 4]
  opSingle: 8000,                       // average single-room supplement a seat (₹32,000 from a quarter of the guests)
  opPilot: 90000,                       // price of the 2028 Terms
  /* --- online seminars (six evenings with one scholar) and membership (the recorded Terms, a live seminar a month, first call on places) --- */
  semN:     [3, 4, 6, 6, 6], semSeats: 40, semPrice: 6000, semShare: 0.5,       // half to the scholar
  members:  [0, 100, 250, 500, 800], memberFee: 9000, memberCost: 0.30,    // Indians rarely pay for content: kept small

  /* --- direct costs (₹, 2028 prices) --- */
  roomSingle: 11500,                    // partner house or estate, midweek, a room each, all meals, exclusive use (v3.5 used 8,000 a guest-night twin;
                                        //   the review called that optimistic)
  roomTwin: 7500,                       // midweek, a guest-night, twin share
  facRoom: 6000,                        // a faculty room-night
  spFaculty: 240000,                    // sponsored Term: two moderators or scholars for four days, an evening with a master
  opFaculty: 210000,                    // open Term: lead scholar five days (₹30,000 a day), a master two days [lane 8: day fees 6,000 to 40,000]
  fyFaculty: 400000,                    // Forest Year, each of the two weeks: scholars, masters, moderators
  fyYear: 820000,                       // Forest Year, between the weeks: ten live seminars, four facilitated circles, the platform
  fyTravel: 250000,                     // Forest Year, each week: airport transfers, coach, entries
  fyKit: 10000,                         // a fellow: readers, books, the record
  leaderDay: 10000, hostDay: 5000,      // the bench is paid by the day: a resident leader (an early-career scholar trained to teach on foot)
                                        //   and a host on every Term; two leaders on a Forest Year week. Kept by a promise of days, not a salary.
  coach: 35000,                         // coach or cars from Mumbai and Pune, a Term
  perGuest: 3000,                       // reader and book, site fees, participant cover, sundries
  royalty: 0.02,                        // of open-Term revenue to the institution that reviews the curriculum and co-signs the record

  /* --- people (₹ lakh a year at 2028 wages; FTE by year) --- */
  team: {
    dean:      { cost: 24, fte: [0.5, 1, 1, 1, 1] },       // dean of studies: a scholar of standing, resident, with equity; the public voice
    opPartner: { cost: 30, fte: [0.9, 1, 1, 1, 1] },       // operating partner: director and responsible person (TEAM-03); with equity
    practice:  { cost: 20, fte: [0.25, 1, 1, 1, 1] },      // head teacher of the practice (TEAM-04)
    fellows:   { cost: 12, fte: [0.25, 1, 1, 1, 1.5] },    // Forest Year manager: admissions, the fellows' care through the year
    coord:     { cost: 8,  fte: [1, 1.5, 2, 2, 2.5] },     // programme coordinators
    accounts:  { cost: 15, fte: [0, 1, 1, 1, 2] },         // partnerships manager: looks after the forums, firms and chapters the founder signs
    editor:    { cost: 12, fte: [0.5, 1, 1, 1, 1] }        // editor and producer: the recordings, the list, the website
  },
  founderPay: [0, 30, 60, 90, 120],     // IN the cost base. 2028: none (the founder keeps the day job until the lines in §22 are met)
  founderFlex: false,                   // true = the founder is paid only out of what the business earns that year (never from capital)
  teamScale: 1,                         // multiplier on the manager, coordinator and partnerships roles (a trimmed team in a slow year)
  mktFixed: [8, 12, 15, 18, 20], mktOpen: 0.06,            // paid media only for open seats
  salesTravel: [8, 12, 12, 14, 14],     // selling trips, in India and abroad
  admin: [18, 22, 26, 28, 30],          // office, accounts, legal, company insurance
  regTrain: [3, 3, 2, 2, 2],            // registration, first-aid training
  tech: [8, 10, 12, 12, 12],            // one contractor and cloud; the founder builds the software
  feesInr: 0.02, feesUsd: 0.035, seva: 0.01,
  capex: [10, 5, 5, 5, 5],              // library, recording kit, field equipment, the book
  tax: 0.2517, buffer: 25,

  /* --- an India edition of the year (scenario only): residents, same two weeks, rupee price --- */
  inN: [0, 0, 0, 0, 0], inSize: 16, inPrice: 450000,

  /* --- a leased house (scenario only) --- */
  house: false, houseYear: 2,           // index of the first year (2 = from October 2030, a quarter-year)
  houseRefit: 100, houseRent: 0.20,     // refit ₹ lakh; rent as a share of the room value sold through the house (no minimum guarantee)
  houseStaff: 45, houseVar: 2500,       // staff and upkeep a year; variable cost a guest-night
  houseShare: 0.6,                      // share of all Term nights held in the house

  /* --- ownership (for the founder's income only) --- */
  founderShare: 0.70                    // dean 10%, operating partner 10%, faculty and team pool 10%
};

function ext(a, b){ var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

function runModel(opt){
  var o = ext(BASE, opt || {});
  function v(arr, i){                    // volume in year i, with the multiplier and the lag
    var j = i - o.lag, x = j < 0 ? 0 : arr[j];
    if (o.lag > 0 && i === 0) x = arr[0] * 0.5;
    return x * o.vol;
  }
  function at(arr, i){ return arr[Math.max(0, i - o.lag)]; }
  var years = [], cum = -o.pre, minCum = -o.pre, cumEbt = -o.pre, taxPaid = 0, capexStock = [];
  for (var i = 0; i < N; i++){
    var pi = Math.pow(1.06, i), wi = Math.pow(1.07, i), L = {}, C = {};
    var hs = o.house && i >= o.houseYear ? o.houseShare * (i === o.houseYear ? 0.25 : 1) : 0;      // share of nights in the leased house
    function room(rate){ return (1 - hs) * rate + hs * o.houseVar; }
    function bench(days, leaders){ return (o.leaderDay * (leaders || 1) + o.hostDay) * days; }

    // the Forest Year (and the India edition, if any): two six-night weeks a cohort
    var fyCoh = v(o.fyN, i), fellows = fyCoh * at(o.fySize, i);
    var inCoh = v(o.inN, i), inFellows = inCoh * o.inSize;
    L.forest = (fellows * o.fyUsd * o.fx + inFellows * o.inPrice) * pi / LAKH;
    C.forest = ((fellows + inFellows) * (12 * room(o.roomSingle) + o.fyKit)
             + (fyCoh + inCoh) * (2 * (o.fyFaculty + 2 * 6 * o.facRoom * (1 - hs) + o.fyTravel + bench(7, 2)) + o.fyYear)) * pi / LAKH
             + fellows * o.fyUsd * o.fx * pi / LAKH * o.fyChannel * o.fyChannelShare;

    // sponsored Terms: three nights
    var spT = v(o.spN, i), spGuests = spT * at(o.spSize, i);
    L.spon = spGuests * o.spPrice * pi / LAKH;
    if (i === 0 && o.lag === 0) L.spon -= 2 * o.spSize[0] * o.vol * (o.spPrice - o.spPilot) / LAKH;     // two prototypes at the pilot price
    C.spon = (spGuests * (3 * room(o.roomSingle) + o.perGuest) + spT * (o.spFaculty + 2 * 3 * o.facRoom * (1 - hs) + o.coach + bench(4))) * pi / LAKH;

    // open Terms: four nights
    var opT = v(o.opN, i), opGuests = opT * at(o.opLoad, i);
    L.open = opGuests * ((i === 0 && o.lag === 0 ? o.opPilot : o.opPrice) + o.opSingle) * pi / LAKH;
    C.open = (opGuests * (4 * room(o.roomTwin) + o.perGuest) + opT * (o.opFaculty + 2 * 4 * o.facRoom * (1 - hs) + o.coach + bench(5))) * pi / LAKH + L.open * o.royalty;

    // online seminars and membership
    L.online = (v(o.semN, i) * o.semSeats * o.semPrice + v(o.members, i) * o.memberFee) * pi / LAKH;
    C.online = (v(o.semN, i) * o.semSeats * o.semPrice * o.semShare + v(o.members, i) * o.memberFee * o.memberCost) * pi / LAKH;

    var rev = L.forest + L.spon + L.open + L.online, direct = C.forest + C.spon + C.open + C.online, gp = rev - direct;
    var nights = (fellows + inFellows) * 12 + spGuests * 3 + opGuests * 4;

    // the leased house
    var houseCost = 0, houseCapex = 0;
    if (hs > 0){
      houseCost = nights * hs * o.roomSingle * o.houseRent * pi / LAKH + o.houseStaff * wi * (i === o.houseYear ? 0.25 : 1);
      if (i === o.houseYear) houseCapex = o.houseRefit;
    }

    // people and overheads
    var team = 0, k;
    for (k in o.team) team += o.team[k].cost * o.team[k].fte[i] * (/fellows|coord|accounts/.test(k) ? o.teamScale : 1);
    team *= wi;
    var fpTarget = o.founderPay[i] * wi;
    var usd = fellows * o.fyUsd * o.fx * pi / LAKH;
    var over = o.mktFixed[i] + o.mktOpen * L.open + o.salesTravel[i] + o.admin[i] + o.regTrain[i] + o.tech[i] + o.feesUsd * usd + o.feesInr * (rev - usd) + o.seva * rev;
    var before = gp - houseCost - team - over;                                  // EBITDA before the founder's pay
    var fp = o.founderFlex ? Math.min(fpTarget, Math.max(0, before)) : fpTarget;
    var ebitda = before - fp;

    var capex = o.capex[i] + houseCapex; capexStock.push(capex);
    var dep = 0; for (var j = Math.max(0, i - 3); j <= i; j++) dep += capexStock[j] / 4;
    cumEbt += ebitda - dep;
    var tax = Math.max(0, o.tax * cumEbt) - taxPaid; taxPaid += tax;
    var net = ebitda - tax - capex;
    cum += net; if (cum < minCum) minCum = cum;
    var pat = ebitda - dep - tax;
    years.push({ year: START + i, lines: L, costs: C, rev: rev, gp: gp, gm: gp / rev, team: team, founderPay: fp, over: over, houseCost: houseCost,
      before: before, ebitda: ebitda, margin: ebitda / rev, tax: tax, capex: capex, net: net, cum: cum, pat: pat,
      terms: (fyCoh + inCoh) * 2 + spT + opT, guests: fellows + inFellows + spGuests + opGuests, guestNights: nights,
      // what the business itself earns for the founder: pay only up to EBITDA before that pay, plus the founder's share of profit after tax
      earns: Math.max(0, Math.min(fpTarget, before)) + Math.max(0, pat) * o.founderShare });
  }
  var last = years[N - 1], pb = null;
  for (var y = 0; y < N; y++) if (years[y].cum >= 0){ pb = years[y].year; break; }
  if (pb === null) pb = last.net > 0 ? 2032 + Math.ceil(-last.cum / last.net) : 'never';
  if (typeof pb === 'number' && pb > 2040) pb = 'after 2040';
  return { years: years, invest: Math.max(0, o.buffer - minCum), low: minCum, payback: pb, opt: o, stage: [-o.pre, years[0].cum, years[1].cum],
    // a 2032 sale at five times EBITDA (the venture review's multiple), with a hired chief executive at ₹75 lakh (2028 wages) in the founder's place
    exit5x: Math.max(0, last.before - 75 * Math.pow(1.07, N - 1)) * 5 };
}

var NOFY = [0, 0, 0, 0, 0];
var SCENARIOS = [
  ['Base (v4.0 candidate)', {}],
  ['Base, founder paid only from earnings', { founderFlex: true }],
  ['Volumes at 70%', { vol: 0.7 }],
  ['Volumes at 70%, team trimmed, founder paid only from earnings', { vol: 0.7, teamScale: 0.75, founderFlex: true }],
  ['Volumes at half, team trimmed, founder paid only from earnings', { vol: 0.5, teamScale: 0.6, founderFlex: true }],
  ['Ramp one year late', { lag: 1 }],
  ['No Forest Year (and no manager for it)', { fyN: NOFY, team: ext(BASE.team, { fellows: { cost: 12, fte: NOFY } }) }],
  ['Forest Year: one cohort a year only', { fyN: [0, 1, 1, 1, 1] }],
  ['Forest Year at US$6,000', { fyUsd: 6000 }],
  ['Forest Year cohorts of 12', { fySize: [0, 12, 12, 12, 12] }],
  ['Sponsored Terms at half', { spN: [2, 4, 7, 10, 13] }],
  ['Sponsored Terms at ₹75,000 a head', { spPrice: 75000 }],
  ['Sponsored Terms at ₹1,30,000 a head', { spPrice: 130000 }],
  ['Open Terms at ₹90,000 and eight guests', { opPrice: 90000, opLoad: [8, 8, 8, 8, 8] }],
  ['Rooms 25% dearer', { roomSingle: 14375, roomTwin: 9375, facRoom: 7500 }],
  ['Faculty and bench costs doubled', { spFaculty: 480000, opFaculty: 420000, fyFaculty: 800000, fyYear: 1640000, leaderDay: 20000, hostDay: 10000 }],
  ['Founder paid ₹60 lakh from 2028', { founderPay: [60, 60, 60, 90, 120] }],
  ['First Forest Year a year early (January 2028)', { fyN: [1, 1, 2, 2, 3], fySize: [14, 16, 18, 20, 20] }],
  ['An India edition of the year from 2030 (16 at ₹4.5 lakh)', { inN: [0, 0, 1, 1, 2] }],
  ['With a leased house from October 2030', { house: true }],
  ['Upside: volumes +25%, sponsored Terms at ₹1,30,000', { vol: 1.25, spPrice: 130000 }]
];

module.exports = runModel; module.exports.runModel = runModel; module.exports.BASE = BASE; module.exports.SCENARIOS = SCENARIOS;

if (require.main === module){
  var MD = process.argv.indexOf('--md') >= 0, R = Math.round;
  var n0 = function(x){ var q = R(x); return (q < 0 ? '−' : '') + Math.abs(q).toLocaleString('en-IN'); };
  var n1 = function(x){ return (x < 0 ? '−' : '') + Math.abs(x).toFixed(1); };
  var pct = function(x){ return n0(x * 100) + '%'; };
  var row = function(a){ return MD ? '| ' + a.join(' | ') + ' |' : a.join('  ·  '); };
  var table = function(out, head){ out.push(row(head)); if (MD) out.push(row(head.map(function(){ return '---'; }))); };
  var m = runModel(), Y = m.years, out = [];
  out.push('## Model v4.0 candidate: base case'); out.push('');
  table(out, ['₹ lakh'].concat(Y.map(function(y){ return y.year; })));
  function line(name, fn, f){ out.push(row([name].concat(Y.map(function(y){ return (f || n0)(fn(y)); })))); }
  line('Forest Year', function(y){ return y.lines.forest; });
  line('Sponsored Terms', function(y){ return y.lines.spon; });
  line('Open Terms', function(y){ return y.lines.open; });
  line('Online seminars and membership', function(y){ return y.lines.online; });
  line('Revenue', function(y){ return y.rev; });
  line('Gross profit', function(y){ return y.gp; });
  line('Gross margin', function(y){ return y.gm; }, pct);
  line('People (without the founder)', function(y){ return y.team; });
  line('Other overheads', function(y){ return y.over; });
  line('EBITDA before founder pay', function(y){ return y.before; });
  line('Founder pay (target)', function(y){ return y.founderPay; });
  line('EBITDA after founder pay', function(y){ return y.ebitda; });
  line('Capex', function(y){ return y.capex; });
  line('Net cash', function(y){ return y.net; });
  line('Cumulative cash (2027: −' + m.opt.pre + ')', function(y){ return y.cum; });
  line('The business earns for the founder', function(y){ return y.earns; });
  line('Term weeks run', function(y){ return y.terms; });
  line('Guests and fellows', function(y){ return y.guests; });
  line('Guest-nights', function(y){ return y.guestNights; });
  out.push('');
  out.push('Investment (lowest cash point plus ₹' + m.opt.buffer + ' lakh buffer): ₹' + n0(m.invest) + ' lakh. Payback: ' + m.payback + '.');
  out.push('Sale value in 2032 at 5× EBITDA, with a hired chief executive in the founder\'s place: ₹' + n0(m.exit5x) + ' lakh (the founder\'s ' + pct(m.opt.founderShare) + ': ₹' + n0(m.exit5x * m.opt.founderShare) + ' lakh).');
  out.push('Cash at risk by stage (cumulative, ₹ lakh): end 2027 ' + n0(m.stage[0]) + '; end 2028 ' + n0(m.stage[1]) + '; end 2029 ' + n0(m.stage[2]) + '.');
  out.push('');

  out.push('### One unit at 2028 prices (₹ lakh)'); out.push('');
  table(out, ['Unit', 'Guests', 'Revenue', 'Direct cost', 'Gross profit', 'Gross margin']);
  (function(){ var o = m.opt, g, r, c;
    g = 20; r = g * o.fyUsd * o.fx; c = g * (12 * o.roomSingle + o.fyKit) + 2 * (o.fyFaculty + 12 * o.facRoom + o.fyTravel + (2 * o.leaderDay + o.hostDay) * 7) + o.fyYear + r * o.fyChannel * o.fyChannelShare;
    out.push(row(['Forest Year cohort (12 months, two weeks in the hills)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)]));
    g = 12; r = g * o.spPrice; c = g * (3 * o.roomSingle + o.perGuest) + o.spFaculty + 6 * o.facRoom + o.coach + (o.leaderDay + o.hostDay) * 4;
    out.push(row(['Sponsored Term (3 nights)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)]));
    g = 12; r = g * (o.opPrice + o.opSingle); c = g * (4 * o.roomTwin + o.perGuest) + o.opFaculty + 8 * o.facRoom + o.coach + (o.leaderDay + o.hostDay) * 5 + r * o.royalty;
    out.push(row(['Open Term (4 nights)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)]));
  })();
  out.push('');

  out.push('### Scenarios'); out.push('');
  table(out, ['Scenario', 'Investment', 'Revenue 2030', 'Revenue 2032', 'EBITDA before founder pay 2030', '2032', 'Founder earns 2030', '2032', 'Payback']);
  SCENARIOS.forEach(function(s){ var r = runModel(s[1]), a = r.years;
    out.push(row([s[0], n0(r.invest), n0(a[2].rev), n0(a[4].rev), n0(a[2].before), n0(a[4].before), n0(a[2].earns), n0(a[4].earns), String(r.payback)])); });
  out.push('');
  out.push('"Founder earns" = pay only up to what the business earns before that pay, plus ' + pct(m.opt.founderShare) + ' of profit after tax. Investment and payback count the founder\'s full target pay as a cost unless the scenario says "paid only from earnings".');
  out.push('');

  // breakeven volume multiplier (bisection on vol)
  function be(i, key){ var lo = 0.05, hi = 3; for (var t = 0; t < 40; t++){ var mid = (lo + hi) / 2; if (runModel({ vol: mid }).years[i][key] > 0) hi = mid; else lo = mid; } return hi; }
  out.push('Breakeven before founder pay: ' + pct(be(2, 'before')) + ' of planned volume in 2030, ' + pct(be(4, 'before')) + ' in 2032. After the founder\'s full target pay: ' + pct(be(2, 'ebitda')) + ' in 2030, ' + pct(be(4, 'ebitda')) + ' in 2032.');
  console.log(out.join('\n'));
}
