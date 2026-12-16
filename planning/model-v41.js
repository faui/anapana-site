/* Bhuma model v4.1 CANDIDATE, revision B (16 Dec 2026): "a kept valley".
   Not the base case. v3.5 (planning/model-v35.js) stays the base until the founder adopts a model by its own decision.
   Written for the evaluation of the founder's note of 16 Dec 2026 (planning/research/origin-angle/, decision log §23).

   The business is an adventure and wellness outfitter that works in ONE named valley under an open agreement with its
   villages, and later in more valleys by the same formula. It is not a school and not a farm. Lines, per valley:
     private valley stays   a whole group that already exists (a peer forum, a leadership team, a family, a reunion batch,
                            a teacher's circle): three nights, one group in the valley at a time, the valley's hosts, the walk,
                            the house table, the practice (never charged for). Priced by the group, sold by the founder.
                            This is the engine.
     rains weeks            June to September, the public: six nights in one house. Short walks, the monsoon table, long quiet.
     open Weekends          the public: two nights, Friday to Sunday, twelve places. A few a year: the showcase.
     weeks from abroad      a scenario, not in the plan: a group of Indians abroad that already exists (an alumni chapter,
                            an association, a family) takes the valley for six nights, priced in dollars.
   Rooms are bought from partner houses. A kept house (a long lease, refitted, run by a local team) is a scenario.
   "The keep": 5% of every invoice goes to a named village body and is published each year. It is carried here as a cost
   inside the price, which is the cautious reading (printed on top of the price it would cost the business nothing).

   Revision B (after the independent review, planning/research/origin-angle/06-review.md). Revision A was too kind in its
   inputs. Changed here: private guests sleep in rooms alone (₹11,500 a head-night blended, not ₹7,500 twin share); GST is
   costed on the 5% tour route (no credit: 18% on rooms is a cost); the kitchen lead and the full-time head teacher are
   back as decided (TEAM-04); the operating partner takes 10% of what the business earns (TEAM-05 offers 10 to 20% equity);
   selling costs 4% of private revenue, not 2%; refunds 3% of revenue; the keep has a floor; a kept house pays a fixed
   minimum rent; a hired seller costs ₹45 lakh; bank transfers cost 1%, not 2%. The model now also counts the nights of
   the year the one house is taken, because one group at a time sets a limit.

   Money: ₹ lakh unless stated. Inputs at 2028 prices; prices and per-guest costs rise 6% a year, wages 7% (as v3.5).
   So a "₹9.72 lakh" group pays ₹12.27 lakh in 2032 and a "US$3,000" head US$3,787 at ₹88. A case with prices rising 3% is run.
   Dollar prices also rise 6% a year in rupee terms at a fixed ₹88 (3% in dollars, a rupee 3% weaker a year), as v4.0 revision E.
   ALL PRICES ARE NET OF GST. The buyer pays 5% on top (tour route, the base here) or 18% (with credit; a scenario).
   EVERY volume and price below is a GUESS until guests have paid.
   Anchors: room and people costs from v3.5 and v4.0; prices from the decided tier (STRA-17: ₹15,000 to 22,500 a
   guest-night) and from planning/research/model-search/13-evidence-cohorts-prices.md for bodies that pay for a group.

   Run: node planning/model-v41.js          (summary and scenarios)
        node planning/model-v41.js --md     (markdown tables)                                                            */

var LAKH = 1e5, START = 2028, N = 5, HORIZON = 2040;

var BASE = {
  vol: 1,                 // multiplier on every volume
  price: 1,               // multiplier on every price
  lag: 0,                 // years the ramp runs late
  pre: 22,                // 2027: company, counsel and scouting as v3.5 (17), plus the valley agreement and two prototypes (5)
  valleys: [0],           // the year index in which each valley opens (0 = 2028). One valley is the plan.
  priceUp: 0.06,          // yearly rise in every price
  costUp: 0.06,           // yearly rise in per-guest costs and overheads
  wageUp: 0.07,           // yearly rise in wages

  /* --- lines, per valley, by the valley's age (0 = its opening year: pilots in the rains, launch in October) --- */
  pvN:    [3, 7, 12, 18, 24],     // private valley stays a year. Close to the ramp of whole-group sales that three reviewers read
                                  //   in v4.0 (18 sponsored Terms and 9 weeks by 2032), here sold by the founder, with one associate
                                  //   from 2030.
  pvHeads: 11,                    // people who come, the group's own leader included (a forum is 8 to 10; a team or a family 12 to 14)
  pvNights: 3,
  pvGroup: 810000,                // ₹ for the group, net: ₹22,500 a guest-night for twelve, the top of the decided tier (STRA-17).
                                  //   Senior Indians paid ₹1.25 lakh a head for two nights at a management body's retreat in a resort,
                                  //   and companies pay ₹19,000 to 30,000 a head a day before the stay [model-search lanes 5, 13].
                                  //   Those prices carry a known name. ₹9.72 lakh (₹27,000 a night for twelve) is the price to test.
  rwN:    [1, 2, 3, 4, 4],        // rains weeks a year (June to September), open to the public
  rwLoad: [8, 9, 10, 10, 10],
  rwNights: 6,
  rwRate: 18000,                  // ₹1,08,000 for six nights
  owN:    [4, 6, 6, 6, 6],        // open Weekends a year
  owLoad: [8, 9, 10, 10, 10],     // paying guests (12 places)
  owNights: 2,
  owRate: 18000,                  // the Weekend of v3.5: ₹36,000 for two nights
  abN:    [0, 0, 0, 0, 0],        // weeks for groups from abroad (scenario only; counted by calendar year, in the first valley)
  abHeads: 16, abNights: 6,
  abUsd: 3000, fx: 88,            // a head in a room alone, net: the pass mark of v4.0's week, set there against a physicians' body that
                                  //   sells four nights in India at US$2,549 and an academy in these hills at US$2,550 for five nights
                                  //   [model-search lane 12, V]. Those weeks carry teaching; this one does not. Unproven.
  abYield: 0.89,                  // 40% come as couples and the partner pays 70%; a body takes 10% on the half of the seats it brings
  abRoom: 11500,                  // a head-night: rooms alone at ₹13,500, couples' rooms at ₹17,000 (v4.0)
  abTravel: 250000,               // a week: airport transfers, coach, entries (v4.0)
  abVoices: 60000,                // a week: two evenings with a historian or a naturalist of the valley
  abPerHead: 8000,                // cover with evacuation, sundries
  abFees: 0.035,

  /* --- direct costs (₹, 2028 prices) --- */
  roomPv: 11500,                              // a private guest-night, all meals: forum members and senior teams sleep in rooms alone
                                              //   (₹13,500, v4.0); families share. Blended, the same figure as the weeks from abroad.
                                              //   One group at a time also means the whole house is bought. Revision A had ₹7,500.
  roomOw: 8000, roomRw: 7000,                 // the public, twin share, all meals (v3.5 uses 8,000 at weekends). Rains weeks include weekdays.
  gstRooms: 0.18,                             // GST on guest rooms that the business cannot reclaim on the 5% tour route (rooms above
                                              //   ₹7,500 a room-night carry 18%). On the 18% route it is reclaimed: set to 0.
  gstStaffRooms: 0.05,                        // rooms at or under ₹7,500 carry 5%
  gstRent: 0.18,                              // on the rent of a kept house
  staffRooms: 2, staffRoom: 5000,             // host and practice teacher: a room-night each
  teacher: 8000,                              // a practice teacher, paid by the day (nights + 1); the host is a salaried lead (below)
  guides: 2, guide: 3000,                     // village guides, by the day: local people, named, paid at the top of the Trail Fellow rate
  table: 600,                                 // a guest-night: one meal a day cooked by a named village group at the rate it sets
  coach: 35000,                               // a departure
  perGuest: 2500,                             // a head: cover, entries, sundries, one small thing made by a named household
  keep: 0.05,                                 // of revenue, to the valley's village body, published yearly
  keepFloor: 3,                               // ₹ lakh a year at 2028 prices: the least the valley is paid, whatever is sold
  fees: 0.02, feesPriv: 0.01,                 // payment fees: cards for the public, bank transfers for groups
  refunds: 0.03,                              // of revenue: cancellations inside the terms, weather, a stay put right

  /* --- people (₹ lakh a year at 2028 wages; FTE by year for the centre, by valley age for a valley) --- */
  centre: {
    opPartner: { cost: 30, fte: [0.85, 1, 1, 1, 1] },          // operating partner: responsible person, leads the first valley (TEAM-05)
    teacher:   { cost: 20, fte: [0.25, 1, 1, 1, 1] },          // head teacher of the practice, from launch (TEAM-04 as decided). A day
                                                               //   teacher is still paid on every departure: a double count of ₹10 to 21
                                                               //   lakh in 2032, kept, and set against what the model leaves out (the
                                                               //   evaluation, section 6.1).
    kitchen:   { cost: 12, fte: [0, 0.5, 1, 1, 1] },           // kitchen lead from mid-2029 (TEAM-04 as decided): the house table is
                                                               //   cooked in a partner's kitchen and still has to be ours
    accounts:  { cost: 7,  fte: [0.25, 0.5, 0.5, 1, 1] },
    partner:   { cost: 12, fte: [0, 0, 1, 1, 1] }              // partnerships associate: supports the founder, who sells
  },
  valleyTeam: {
    coord:     { cost: 8,  fte: [0.5, 1, 1, 1.5, 2] },         // programme coordinators
    lead:      { cost: 7,  fte: [1, 1, 1, 2, 2] }              // salaried local leads: the host on every departure
  },
  valleyLead: 18,                 // a valley lead for each valley after the first, from its opening year
  seller: 0,                      // ₹ lakh a year for a hired seller from 2029 (scenario: the founder does not sell)
  partnerShare: 0.10,             // the operating partner's share of what the business earns in a year, when it earns (TEAM-05
                                  //   offers 10 to 20% vesting equity). Taken before the founder is paid.
  founderPay: [0, 30, 60, 90, 120],
  founderFlex: true,              // the founder is paid only out of what the business earns that year, never from capital

  /* --- overheads (₹ lakh, by year, at 2028 prices) --- */
  mktFixed: [6, 8, 8, 10, 10], mktOpen: 0.08,              // paid media only for open places
  sellVar: 0.04,                                           // of private revenue: hosted visits, proposals, and the 10 to 15% that
                                                           //   offsite bookers and forum facilitators take on the stays they bring.
                                                           //   Also charged on weeks from abroad, whose organiser's 10% is already in
                                                           //   abYield: a double count of about ₹11 lakh in 2032, kept (as above).
  salesTravel: [6, 8, 10, 10, 10],
  admin: [15, 20, 24, 26, 28],                             // office, accounts, legal, company insurance (as v4.0)
  regTrain: [4, 3, 3, 3, 3],                               // operator registration, first-aid and rescue training
  tech: [6, 8, 10, 10, 10],                                // cloud and one part-time contractor; the founder builds the software
  ledger: [1, 2, 2, 2, 2],                                 // the yearly public account of the keep, checked by an outside accountant
  valleyOpen: 15, valleyRun: 6,                            // each valley after the first: opening cost; yearly overhead
  capex: [12, 6, 5, 5, 5], valleyCapex: 8,                 // safety kit, radios, fittings shared with host houses
  tax: 0.2517, buffer: 25,

  /* --- a kept house (scenario): a long lease on an existing house in the valley, refitted, run by a local team --- */
  house: null,                    // { year: 2 } = from October of that year index (a quarter year), in the first valley
  houseRefit: 120,                // ₹ lakh
  houseRent: 0.20,                // of the room value sold through the house
  houseMin: 30,                   // ₹ lakh a year at 2028 prices: the least rent an owner would sign for
  houseStaff: 40,                 // ₹ lakh a year at 2028 wages
  houseVar: 2200,                 // ₹ a guest-night: food, laundry, power
  houseShare: 0.7                 // share of the first valley's guest-nights held in the house: a house of twelve rooms does not hold
                                  //   sixteen in rooms alone. NONE of the house's terms has been quoted: the case is a hypothesis.
};

function ext(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
function at(arr, a) { return a < 0 ? 0 : arr[Math.min(a, arr.length - 1)]; }

/* direct cost of one departure at 2028 prices, before the keep and fees. s = share of its nights held in a kept house */
function directCost(o, L, s) {
  var hn = L.heads * L.nights;
  var rooms = hn * L.room * (1 - s) * (1 + o.gstRooms) + hn * s * (o.houseRent * L.room * (1 + o.gstRent) + o.houseVar);
  return rooms + o.staffRooms * L.nights * o.staffRoom * (1 - s) * (1 + o.gstStaffRooms) + (L.nights + 1) * (o.teacher + o.guides * o.guide)
       + hn * o.table + (L.travel || o.coach) + L.heads * (L.perHead || o.perGuest) + (L.extra || 0);
}
function takings(L) { return L.group ? L.group : L.perHeadPrice ? L.heads * L.perHeadPrice : L.heads * L.nights * L.rate; }
function abroadLine(o, n) {
  return { n: n, heads: o.abHeads, nights: o.abNights, perHeadPrice: o.abUsd * o.fx * o.abYield, room: o.abRoom, kind: 'priv',
    travel: o.abTravel, perHead: o.abPerHead, extra: o.abVoices, fees: o.abFees };
}

function runModel(opt) {
  var o = ext(BASE, opt || {});
  var years = [], cum = -o.pre, cumB = -o.pre, low = -o.pre, loss = o.pre, lossB = o.pre;
  for (var i = 0; i < N; i++) {
    var pi = Math.pow(1 + o.costUp, i), pp = Math.pow(1 + o.priceUp, i), wi = Math.pow(1 + o.wageUp, i);
    var rev = 0, direct = 0, people = 0, over = 0, capex = at(o.capex, i);
    var revOpen = 0, revPriv = 0, guests = 0, gn = 0, keep = 0, deps = 0, nights = 0, houseRentPaid = 0, houseDue = 0;
    o.valleys.forEach(function (k, vi) {
      if (i < k) return;
      var a = i - k - o.lag;
      if (vi > 0) {                                   // a later valley: its own lead, opening cost and overhead
        people += o.valleyLead * wi;
        over += ((i === k ? o.valleyOpen : 0) + o.valleyRun) * pi;
        if (i === k) capex += o.valleyCapex;
      }
      for (var r in o.valleyTeam) people += o.valleyTeam[r].cost * at(o.valleyTeam[r].fte, Math.max(a, 0)) * wi;
      if (a < 0) return;
      var lines = [
        { n: at(o.pvN, a), heads: o.pvHeads, nights: o.pvNights, group: o.pvGroup, room: o.roomPv, kind: 'priv', fees: o.feesPriv },
        { n: at(o.rwN, a), heads: at(o.rwLoad, a), nights: o.rwNights, rate: o.rwRate, room: o.roomRw, kind: 'open' },
        { n: at(o.owN, a), heads: at(o.owLoad, a), nights: o.owNights, rate: o.owRate, room: o.roomOw, kind: 'open' }
      ];
      if (vi === 0) lines.push(abroadLine(o, at(o.abN, i)));
      var houseOn = o.house && vi === 0 && i >= o.house.year;
      var houseFrac = houseOn ? (i === o.house.year ? 0.25 : 1) : 0;
      lines.forEach(function (L) {
        var n = L.n * o.vol; if (!n) return;
        var r = n * takings(L) * o.price * pp / LAKH, sh = o.houseShare * houseFrac;
        direct += n * directCost(o, L, sh) * pi / LAKH + r * (o.keep + (L.fees || o.fees) + o.refunds);
        keep += r * o.keep;
        houseRentPaid += n * L.heads * L.nights * sh * o.houseRent * L.room * pi / LAKH;
        rev += r; if (L.kind === 'open') revOpen += r; else revPriv += r;
        guests += n * L.heads; gn += n * L.heads * L.nights; deps += n;
        if (vi === 0) nights += n * L.nights;
      });
      if (houseFrac) { people += o.houseStaff * houseFrac * wi; houseDue += o.houseMin * houseFrac * pi; }
    });
    if (houseDue > houseRentPaid) direct += (houseDue - houseRentPaid) * (1 + o.gstRent);   // the fixed minimum rent of a kept house
    var floor = o.keepFloor * pi;                                                           // the least the valley is paid
    if (keep < floor) { direct += floor - keep; keep = floor; }
    if (o.house && i === o.house.year) capex += o.houseRefit;
    for (var c2 in o.centre) people += o.centre[c2].cost * at(o.centre[c2].fte, i) * wi;
    if (o.seller && i >= 1) people += o.seller * wi;
    over += (at(o.mktFixed, i) + at(o.salesTravel, i) + at(o.admin, i) + at(o.regTrain, i) + at(o.tech, i) + at(o.ledger, i)) * pi
          + revOpen * o.mktOpen + revPriv * o.sellVar;
    var gp = rev - direct, op = gp - people - over;
    var share = op > 0 ? op * o.partnerShare : 0, before = op - share;   // "before founder pay" is after the operating partner's share
    var target = at(o.founderPay, i) * wi;
    var pay = o.founderFlex ? Math.min(target, Math.max(0, before)) : target;
    // tax on profit after the founder's pay, after losses brought forward (capex is expensed here: a small simplification)
    var profit = before - pay - capex, tax = 0;
    if (profit > 0) { var used = Math.min(loss, profit); loss -= used; tax = (profit - used) * o.tax; } else loss += -profit;
    var profitB = before - capex, taxB = 0;
    if (profitB > 0) { var usedB = Math.min(lossB, profitB); lossB -= usedB; taxB = (profitB - usedB) * o.tax; } else lossB += -profitB;
    var cash = before - pay - capex - tax, cashB = before - capex - taxB;
    cum += cash; cumB += cashB; low = Math.min(low, cum);
    years.push({ year: START + i, rev: rev, gp: gp, gm: rev ? gp / rev : 0, people: people, over: over, op: op, share: share, before: before,
      real: before / wi, pay: pay, nights: nights,
      capex: capex, tax: tax, cash: cash, cum: cum, cashB: cashB, cumB: cumB, out: Math.max(0, -cum), guests: guests, gn: gn,
      keep: keep, deps: deps, revPriv: revPriv, revOpen: revOpen });
  }
  // capital back: inside 2028-32 if the running total turns positive; after 2032 the last year's cash repeats, with no growth
  function back(key, flowKey) {
    for (var j = 0; j < N; j++) if (years[j][key] >= 0) return START + j;
    var c = years[N - 1][key], flow = years[N - 1][flowKey], y = START + N - 1;
    if (flow <= 0) return null;
    while (c < 0 && y < HORIZON) { c += flow; y++; }
    return c >= 0 ? y : null;
  }
  return { years: years, investment: -low + o.buffer, o: o, backBefore: back('cumB', 'cashB'), backAfter: back('cum', 'cash') };
}

/* ---------- unit table: one departure of each line at 2028 prices ---------- */
function unit(o, L) {
  var r = takings(L), c = directCost(o, L, 0) + r * (o.keep + (L.fees || o.fees) + o.refunds);
  return { rev: r / LAKH, cost: c / LAKH, gp: (r - c) / LAKH, gm: (r - c) / r, rooms: L.heads * L.nights * L.room * (1 + o.gstRooms) / r,
    keep: r * o.keep / LAKH, paid5: r * 1.05 / LAKH, paid18: r * 1.18 / LAKH };
}

var TEST = { pvGroup: 972000 };                                // the price to test for a private valley stay: ₹27,000 a night for twelve
var WEEKLY = { pvN: [4, 12, 24, 38, 50] };                     // a private group almost every week by the valley's fifth year
var TENDAYS = { pvN: [3, 9, 17, 27, 36] };                     // a private group every ten days by the valley's fifth year
var ABROAD = { abN: [0, 1, 2, 4, 6] };                         // weeks for groups from abroad, from 2029
var HOUSE = { house: { year: 2 } };                            // a kept house from October 2030
var ORIGINS = { valleys: [0, 2, 4] };                          // a second valley from 2030 and a third from 2032
var ROUTE18 = { gstRooms: 0, gstStaffRooms: 0, gstRent: 0 };   // the 18% GST route: the buyer pays 18% on top, the business reclaims its tax
var SLOW = { priceUp: 0.03 };                                  // prices rise 3% a year while costs rise 6% and wages 7%
var REVA = ext(ROUTE18, { roomPv: 7500, partnerShare: 0, sellVar: 0.02, feesPriv: 0.02, refunds: 0, keepFloor: 0, // revision A's inputs
  centre: ext(BASE.centre, { teacher: { cost: 20, fte: [0.25, 0.25, 0.5, 0.5, 0.5] }, kitchen: { cost: 12, fte: [0, 0, 0, 0, 0] } }) });
var LIKELY = { pvN: [2, 4, 6, 8, 10], abN: [0, 0, 1, 1, 2], abUsd: 2500, abHeads: 12 };   // the reviewer's reading of likely demand
var GOOD = ext(ext(TENDAYS, TEST), ABROAD);                    // the first draft's good case
var SCENARIOS = [
  ['Plan: one valley, rooms bought, decided prices', {}],
  ['Floor: 60% of plan volume', { vol: 0.6 }],
  ['Volumes at 85%', { vol: 0.85 }],
  ['The ramp runs a year late', { lag: 1 }],
  ['Every price 10% lower', { price: 0.9 }],
  ['Every price 10% higher', { price: 1.1 }],
  ['Every private guest in a room alone (₹13,500 a night)', { roomPv: 13500 }],
  ['The 18% GST route (the buyer pays 18% on top; tax on rooms reclaimed)', ROUTE18],
  ['Prices rise 3% a year, costs 6%', SLOW],
  ['No private stays: rains weeks and open Weekends only', { pvN: [0, 0, 0, 0, 0] }],
  ['A hired seller from 2029 at ₹45 lakh (the founder does not sell)', { seller: 45 }],
  ['The keep printed on top of the price (no cost to the business)', { keep: 0, keepFloor: 0 }],
  ['Private stays at ₹9.72 lakh a group (the price to test)', TEST],
  ['The price to test, at 85% volume', ext(TEST, { vol: 0.85 })],
  ['Weeks for groups from abroad added: 1, 2, 4, 6 a year from 2029', ABROAD],
  ['The price to test, and weeks from abroad', ext(TEST, ABROAD)],
  ['A kept house from October 2030', HOUSE],
  ['A private group every ten days by 2032 (36 a year), the price to test', ext(TENDAYS, TEST)],
  ['GOOD CASE: a group every ten days, the price to test, weeks from abroad', GOOD],
  ['Good case as the first draft costed it (revision A inputs)', ext(GOOD, REVA)],
  ['Good case at 85% volume', ext(GOOD, { vol: 0.85 })],
  ['Good case on the 18% GST route', ext(GOOD, ROUTE18)],
  ['Good case, prices rise 3% a year', ext(GOOD, SLOW)],
  ['Good case, every private guest in a room alone', ext(GOOD, { roomPv: 13500 })],
  ['Good case, weeks from abroad at US$2,500 and twelve people', ext(GOOD, { abUsd: 2500, abHeads: 12 })],
  ['Good case, half the weeks from abroad', ext(GOOD, { abN: [0, 0, 1, 2, 3] })],
  ['Good case, a kept house from October 2030', ext(GOOD, HOUSE)],
  ['Good case, a kept house, at 85% volume', ext(ext(GOOD, HOUSE), { vol: 0.85 })],
  ['A group a week (50 a year), the price to test, weeks from abroad', ext(ext(WEEKLY, TEST), ABROAD)],
  ['A group a week, the price to test, weeks from abroad, a kept house', ext(ext(ext(WEEKLY, TEST), ABROAD), HOUSE)],
  ['Three valleys (2028, 2030, 2032) on the plan ramp', ORIGINS],
  ['Three valleys, a group every ten days in each when grown, the price to test, weeks from abroad', ext(ext(ORIGINS, GOOD), {})],
  ['Three valleys, the same, a kept house in the first', ext(ext(ORIGINS, GOOD), HOUSE)],
  ['Likely demand as the reviewer reads it: 10 private stays and 2 weeks from abroad by 2032', LIKELY]
];

function f(x, d) { var s = (Math.abs(x) < 0.5 && !d ? 0 : x).toFixed(d || 0); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace('-', '−'); }
function row(name, m) {
  var y = m.years;
  return [name, f(m.investment), f(y[4].rev), [2, 3, 4].map(function (i) { return f(y[i].before); }).join(' / '), f(y[4].real),
    [2, 3, 4].map(function (i) { return f(y[i].pay); }).join(' / '), f(y[4].out), f(y[4].nights),
    (m.backBefore || 'after ' + HORIZON) + ' / ' + (m.backAfter || 'never')];
}

if (require.main === module) {
  var md = process.argv.indexOf('--md') >= 0, m = runModel({}), o = m.o;
  var pv = function (heads, group, room) { return { heads: heads, nights: 3, group: group, room: room || o.roomPv, fees: o.feesPriv }; };
  var units = [
    ['Private valley stay (11 people, 3 nights, ₹8.10 lakh a group)', unit(o, pv(o.pvHeads, o.pvGroup))],
    ['Private valley stay at ₹9.72 lakh a group', unit(o, pv(o.pvHeads, 972000))],
    ['Private valley stay at ₹9.72 lakh, every guest in a room alone (₹13,500)', unit(o, pv(o.pvHeads, 972000, 13500))],
    ['Private valley stay at ₹9.72 lakh, a forum of 9 in rooms alone', unit(o, pv(9, 972000, 13500))],
    ['Private valley stay at ₹9.72 lakh, on the 18% GST route', unit(ext(o, ROUTE18), pv(o.pvHeads, 972000))],
    ['Private valley stay at ₹9.72 lakh, as the first draft costed it', unit(ext(o, REVA), ext(pv(o.pvHeads, 972000, 7500), { fees: 0.02 }))],
    ['Rains week (10 guests, 6 nights, ₹18,000 a night)', unit(o, { heads: 10, nights: 6, rate: o.rwRate, room: o.roomRw })],
    ['Open Weekend (10 guests, 2 nights, ₹18,000 a night)', unit(o, { heads: 10, nights: 2, rate: o.owRate, room: o.roomOw })],
    ['Open Weekend (8 guests)', unit(o, { heads: 8, nights: 2, rate: o.owRate, room: o.roomOw })],
    ['Week for a group from abroad (16 people, 6 nights, US$3,000 a head alone)', unit(o, abroadLine(o, 1))],
    ['Week from abroad, 12 people at US$2,500', unit(ext(o, { abUsd: 2500, abHeads: 12 }), abroadLine(ext(o, { abUsd: 2500, abHeads: 12 }), 1))]
  ];
  var H1 = ['Year', 'Revenue', 'Gross profit', 'Margin', 'People', 'Overheads', 'Before founder pay', 'Founder pay', 'Capex', 'Capital still out', 'Departures', 'Guests', 'Nights the house is taken', 'The keep'];
  var R1 = function (mm) { return mm.years.map(function (y) { return [y.year, f(y.rev), f(y.gp), Math.round(y.gm * 100) + '%', f(y.people), f(y.over), f(y.before), f(y.pay), f(y.capex), f(y.out), f(y.deps), f(y.guests), f(y.nights), f(y.keep, 1)]; }); };
  var H2 = ['One departure (2028 prices, net of GST)', 'Revenue', 'Direct cost', 'Gross profit', 'Margin', 'Rooms as a share of revenue', 'The keep', 'The buyer pays: 5% route', '18% route'];
  var R2 = units.map(function (u) { return [u[0], f(u[1].rev, 2), f(u[1].cost, 2), f(u[1].gp, 2), Math.round(u[1].gm * 100) + '%', Math.round(u[1].rooms * 100) + '%', f(u[1].keep, 2), f(u[1].paid5, 2), f(u[1].paid18, 2)]; });
  var H3 = ['Case', 'Investment', 'Revenue 2032', 'Before founder pay 2030 / 31 / 32', '2032 in 2028 wages', 'Founder pay 2030 / 31 / 32', 'Capital still out, end 2032', 'Nights taken, 2032', 'Capital back: before / after founder pay'];
  var R3 = SCENARIOS.map(function (s) { return row(s[0], runModel(s[1])); });
  function table(H, R) {
    if (md) { console.log('| ' + H.join(' | ') + ' |'); console.log('|' + H.map(function () { return '---'; }).join('|') + '|'); R.forEach(function (r) { console.log('| ' + r.join(' | ') + ' |'); }); console.log(''); return; }
    var w = H.map(function (h, j) { return Math.max(h.length, Math.max.apply(null, R.map(function (r) { return String(r[j]).length; }))); });
    function line(r) { return r.map(function (c, j) { return j ? String(c).padStart(w[j]) : String(c).padEnd(w[j]); }).join('  '); }
    console.log(line(H)); R.forEach(function (r) { console.log(line(r)); }); console.log('');
  }
  var h = md ? '## ' : '== ';
  if (md) console.log('# Model v4.1 candidate, revision B: outputs\n\nGenerated by `node planning/model-v41.js --md`. A candidate under test, not the base case. ₹ lakh. Prices net of GST. "Before founder pay" is after the operating partner\'s 10% share. Every volume and price is a guess until guests have paid.\n');
  console.log(h + 'Plan: one valley, rooms bought, decided prices. Pre-launch 2027: −' + o.pre + '. Investment ' + f(m.investment) + '.\n');
  table(H1, R1(m));
  var g = runModel(GOOD);
  console.log(h + 'Good case: a group every ten days by 2032, ₹9.72 lakh a group, weeks from abroad. Investment ' + f(g.investment) + '.\n');
  table(H1, R1(g));
  console.log(h + 'One departure\n'); table(H2, R2);
  console.log(h + 'Scenarios\n'); table(H3, R3);
}

module.exports = { runModel: runModel, BASE: BASE, SCENARIOS: SCENARIOS, TEST: TEST, WEEKLY: WEEKLY, TENDAYS: TENDAYS, ABROAD: ABROAD, HOUSE: HOUSE,
  ORIGINS: ORIGINS, ROUTE18: ROUTE18, SLOW: SLOW, REVA: REVA, LIKELY: LIKELY, GOOD: GOOD, ext: ext, unit: unit, abroadLine: abroadLine };
