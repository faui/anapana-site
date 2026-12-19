/* Bhuma model v4.2 EXPLORATION, revision D (19 Dec 2026): "the slow build".
   Not the base case and not a candidate for adoption. v3.5 (planning/model-v35.js) stays the base until the founder adopts
   a model by its own decision. Written for the founder's request of 19 Dec 2026 (planning/research/slow-build/, decision
   log §24): what can be started now and matured over three to four years, and what would it take to pay its owner well.

   The frame that is tested (the founder's to confirm; see planning/research/slow-build/00-brief.md):
     the founder runs the business from Mumbai and convenes its gatherings; a local team runs the days in the valley;
     the guests are first of all people from abroad (and the founder's own circles in Mumbai) who practise and think;
     the valley is kept as in v4.1 (one named valley, named hosts, a published share of every bill);
     the house is very comfortable, very safe and professionally run, and never opulent;
     2027 costs almost nothing; money goes in from 2028 only if 2027 shows it can work.

   Lines:
     gatherings     six nights in the valley for 12 to 14 people, priced in dollars. Three ways they fill:
                    "own" (sold from the business's own list at the full price), "a body" (an alumni chapter or an
                    association abroad brings members who pay the full price, and takes a share), and "a leader" (a
                    teacher abroad buys the six nights as a ground package at a net price and sets their own price).
     journeys       a scenario: ten nights (the valley, the rock-cut caves, a night in Mumbai), sold by partners abroad
                    on commission, as the one priced anchor in the research is sold.
     private stays  three nights for a group that already exists (a forum, a team, a family, a batch), priced by the group.
     the circle     a yearly membership, one year at a time (FINA-12: nothing prepaid beyond a year). Off in the base.
   In 2028 and 2029 a licensed ground partner carries the gatherings for a fee (the founder is not yet in Mumbai and there
   is no team). From 2030 the business runs the ground itself.
   Beds are bought from partner houses until a house is kept. A kept house can be leased and refitted with the business's
   money, or taken under a management contract in which the owner pays for the refit and takes a larger share.

   The cost discipline is that of v4.1 revision B (planning/model-v41.js), which two independent reviews checked:
   guests in rooms alone; GST costed on the 5% tour route (18% on rooms is a cost); refunds; the keep at 5% with a floor;
   fees; a selling cost; prices and per-guest costs rising 6% a year and wages 7%, from 2028 prices.
   What differs: the team is the smallest that can run the frame above (the founder is the responsible person and the
   seller; a valley manager, not an operating partner on a share, leads the ground). That departs from TEAM-04 and
   TEAM-05 as decided, so the decided team is run as a scenario and the difference is shown.

   Revision B (after the independent review, planning/research/slow-build/06-review.md). Revision A was too kind in
   four places. Changed here: gatherings that a leader brings are sold at a net price (US$2,000 a head), not at retail
   less a share; rooms are bought for the founder and the voices (twelve room-nights a gathering); the central house case
   is an owner who takes 60% of the room value with a least rent of ₹30 lakh (40% and no floor is the upside); the circle
   is 150 members by 2032 (220 is the upside); transfers are ₹1.7 lakh a gathering; the good case carries a second host
   and a second person for guests and organisers from 2031; the founder's flights are in the costs. A house that opens
   in October holds 40% of that year's departures, not a quarter.

   Revision C (round 2, planning/research/slow-build/08-brief-round-2.md onward). Nothing in revision B is changed: every
   figure it printed is printed the same. Three lines are added, all off unless a case turns them on, so that the three
   structure directions can be costed beside the gatherings: "accounts" (an institution that sends its own groups under a
   yearly agreement, with voices), "named support" (a company or family that pays to have its name on the conversations),
   and "licence" (others run the format in their own house and pay a yearly fee). Round 2's cases are at the end.

   Revision D (after the independent check, planning/research/slow-build/14-model-check.md). Revision C's round 2 cases
   were too kind. Changed, in round 2's cases only (revision B still prints the same): the room rate follows the weeks
   taken in the year (a written week ₹8,700; falling from twelve weeks to ₹7,500 for a season of twenty weeks), where
   revision C gave every case the season's rate from 2030; the partner's fee carries 18% GST that cannot be reclaimed on
   the 5% route; the thin company has an operations lead from mid-2030; a second convener costs ₹25 lakh, not ₹18 lakh;
   gatherings fill to 13, not 14; company stays cost 8% to sell, not 4%, and take two founder days; high demand has ten
   company stays, not twelve, and named support of ₹10 lakh, not ₹15 lakh; a licence takes twelve founder days a house;
   the 5% GST on rooms holds only while the room alone is billed at ₹7,500 or less.

   Money: ₹ lakh unless stated. ALL PRICES ARE NET OF GST. EVERY volume and price is a GUESS until guests have paid.
   DOLLAR PRICES ARE IN 2028 MONEY. Every price rises 6% a year and the rupee is held at ₹88, so "US$3,000" is charged
   as US$3,371 in 2030 and US$3,787 in 2032. That is fair in rupees only if dollar prices rise about 3% a year and the
   rupee falls about 3% a year. A case with prices rising 3% a year is run.
   "Owner's income" is taken as salary, which the company deducts. Taken as a dividend, ₹132 lakh needs about ₹176 lakh
   of profit before company tax at 25.17%.
   "Owner's income" = what the business earns in the year before the founder is paid and before tax on profit. The mark
   for this round is ₹132 lakh (US$150,000 at ₹88), reached in 2030 or 2031.

   Run: node planning/model-v42.js          (summary, units, scenarios, what it takes)
        node planning/model-v42.js --md     (markdown tables)                                                            */

var LAKH = 1e5, START = 2027, N = 6, MARK = 132;

var BASE = {
  vol: 1, price: 1, lag: 0,
  priceUp: 0.06, costUp: 0.06, wageUp: 0.07,      // from 2028 prices (2027 is carried at 2028 prices)

  /* --- lines, by calendar year 2027..2032 --- */
  gwN:      [0, 2, 4, 7, 10, 12],     // gatherings a year. 2028 = the founding gathering in January and one in December,
                                      //   when the founder can be there. The founder is in Mumbai from about 2030.
  gwHeads:  [0, 12, 12, 13, 14, 14],  // people who come
  gwNights: 6,
  gwUsd: 3000, fx: 88,                // a head in a room alone, net (the pass mark of v4.0 and v4.1; unproven)
  gwCouples: 0.94,                    // 40% come as couples, share a room, and the partner pays 70%
  gwMix: { own: 0.4, body: 0.3, leader: 0.3 },   // how the gatherings of a year fill
  gwOwnMkt: 0.10,                     // cost of filling an own gathering, of its revenue (paid media, hosted calls, a referral thanks)
  gwBodyCut: 0.10,                    // what a body abroad takes on members who pay the full price (v4.1; model-search lane 12)
  gwLeaderNet: 2000,                  // US$ a head, net: what a leader pays for the six nights. Leaders charge their own guests
                                      //   US$2,000 to 2,500 a week and the venue is 30 to 45% of that; foreign operators spend
                                      //   about US$1,700 on the ground for six nights (lane 2 §1; origin-angle/04 §2). US$2,000 is
                                      //   already above that evidence: it assumes the leader charges about US$3,000 for India.
  gwExtraRooms: 12,                   // room-nights bought for people who do not pay: the founder for six nights, and voices who
                                      //   stay two or three nights each (six in all). Not in a leader's week: the leader is the
                                      //   content, so that week carries no voices, no day teacher and no room for the founder.
  gwLeaderFees: 0.01,                 // a leader pays by bank transfer
  gwRoom: 11500,                      // a head-night: rooms alone at ₹13,500, couples' rooms at ₹17,000 (v4.0, v4.1)
  gwTravel: 170000,                   // a gathering: airport transfers both ways with named drivers, a van on call, entries
                                      //   (lane 3 §3 and §6: ₹1.2 to 1.6 lakh for 12 to 16 guests at 2026 prices; v4.1 carried ₹2.5 lakh)
  gwVoices: 120000,                   // a gathering: four sessions with people worth hearing (a scientist, a historian, a naturalist),
                                      //   at ₹30,000 a session with travel. v4.1 had two evenings at ₹60,000.
  gwPerHead: 5000,                    // a doctor on call, water tests, sundries, one made thing. Guests from abroad buy their own
                                      //   medical and evacuation cover and show proof (lane 3 §3); v4.1 carried ₹8,000 with cover
  gwFees: 0.035,                      // cards from abroad

  pvN:     [0, 1, 3, 6, 8, 10],       // private stays a year, sold through the founder's own circles
  pvHeads: 11, pvNights: 3,
  pvGroup: 972000,                    // ₹ for the group, net: ₹27,000 a night for twelve. The "price to test" of v4.1.
  pvRoom: 11500, pvFees: 0.01,
  pvSell: 0.04,                       // of private revenue: hosted visits, proposals, a booker's share

  jrN:     [0, 0, 0, 0, 0, 0],        // journeys a year (scenario)
  jrHeads: 14, jrNights: 10,
  jrUsd: 4800,                        // a head in a room alone, net. The anchor sells 13 nights at US$7,450 sharing (lane 1): about
                                      //   US$570 a night under a teacher's name of 38 years. US$480 a night is a new name's guess.
  jrCut: 0.15,                        // the partner abroad that sells it (a magazine, a centre, a society)
  jrTravel: 350000,                   // coach for ten days, transfers, entries
  jrPerHead: 8000,
  jrExtraRooms: 16,                   // the founder for ten nights, voices for six
  jrRoomOut: 11500,                   // a head-night away from the valley, at the list rate (revision C)

  mbN:   [0, 0, 0, 0, 0, 0],          // members of the circle (scenario)
  mbDues: 40000,                      // ₹ a year, net (lane 4 §3)
  mbServe: 0.60,                      // cost to serve, of dues: the places and evenings given to members, a host for the calls, the
                                      //   platform, card fees. Lane 4 §3: 30 to 50% of dues is kept.

  /* --- round 2: three lines for the structure directions (all off in the base) --- */
  acN:     [0, 0, 0, 0, 0, 0],        // stays a year sent by institutions under yearly agreements (scenario)
  acHeads: 12, acNights: 3,
  acHeadNight: 29500,                 // ₹ a head-night, net: the private stay's price to test (₹9.72 lakh for 11 over three nights)
  acVoices: 60000,                    // a stay: two evenings with a voice, at ₹30,000 a session with travel
  acExtraRooms: 4,                    // room-nights for people who do not pay: a voice for two nights, the host or the founder for two
  acSell: 0.04, acFounderDays: 1,
  gstGround: 0,                       // revision D: GST on the partner's fee, a cost on the 5% route (0.18 in round 2's cases)
  groundNoRooms: false,               // revision D: true = the partner's fee is charged on everything but the rooms
  groundNoRoomsFrom: null,            // revision D: the year index from which that holds (3 = 2030)
  roomAuto: null,                     // revision D: { week, season, partFrom, seasonFrom, notBefore }: the room rate follows the
                                      //   weeks taken in the year (a gathering or a journey = 1 week; a three-night stay = half): the
                                      //   written week's rate up to partFrom weeks, the season's rate from seasonFrom, a straight line between
  allotShort: 0,                      // revision D: weeks guaranteed under an allotment and not filled, a year (a cost)
  gstRoomsOut: null, lowCap: null, roomShare: 0.8,   // revision D: see RESORT5
  licFounderDays: 12,                 // revision D: founder days a licensed house a year
  pvFounderDays: 0,                   // revision D: founder days on a private stay (2 in round 2's cases; revision B counted none)
  sponsor: [0, 0, 0, 0, 0, 0],        // ₹ lakh a year of named support for the conversations (scenario), at 2028 prices
  sponsorServe: 0.25,                 // cost to serve: the evenings it names, places given, a yearly account to the supporter
                                      //   (slow-build/11 §3.2 keeps about three quarters; the valley's share comes off as well)
  licN:    [0, 0, 0, 0, 0, 0],        // houses that run the format under licence (scenario)
  licFee: 8.6,                        // ₹ lakh a year from each, at 2028 prices: a 6% royalty on four gatherings of twelve at
                                      //   US$3,000 (couples at 94%), plus ₹1.5 lakh for the yearly audit (slow-build/09-licence.md §7.1;
                                      //   an estimate; revision C carried 9.1 without the couples' factor)
  licServe: 0.33,                     // cost to serve: two visits a year, about twelve founder-days, keeping the manual current

  /* --- direct costs shared by the lines (₹, 2028 prices; as v4.1 revision B) --- */
  gstRooms: 0.18, gstStaffRooms: 0.05, gstRent: 0.18,
  staffRooms: 2, staffRoom: 5000,
  teacher: 8000,                      // a practice teacher by the day (nights + 1), until a head teacher is on the payroll
  guides: 2, guide: 3000,
  table: 600, coach: 35000, perGuest: 2500,
  keep: 0.05, keepFloor: 3, keepFrom: 1,          // the valley's share, with a floor from 2028
  refunds: 0.03,
  ground: [0, 0.15, 0.15, 0, 0, 0],   // a licensed ground partner's fee, on the ground cost of every departure (lane 3: 15% assumed,
                                      //   handlers add 15 to 30%). It sells as principal until the business holds its own registration.

  /* --- people (₹ lakh a year at 2028 wages; FTE by year 2027..2032) --- */
  team: {
    manager:  { cost: 18, fte: [0, 0, 0.5, 1, 1, 1] },        // valley manager, from mid-2029: runs the ground, the house and the hosts
    host:     { cost: 8,  fte: [0, 0.25, 0.5, 1.5, 2, 2] },   // hosts and programme coordinators (a part-time coordinator at first)
    guest:    { cost: 12, fte: [0, 0, 0.5, 1, 1, 1] },        // guest relations: enquiries, visa letters, travel desk, the list
    kitchen:  { cost: 12, fte: [0, 0, 0, 0.5, 1, 1] },        // kitchen lead (TEAM-04), from mid-2030
    teacher:  { cost: 20, fte: [0, 0, 0, 0.5, 1, 1] },        // head teacher of the practice: half time from 2030, full from 2031
    accounts: { cost: 7,  fte: [0, 0.1, 0.25, 0.5, 0.5, 1] }
  },
  partnerShare: 0,                    // an operating partner's share of what the business earns (TEAM-05: 10 to 20%); scenario
  seller: 0,                          // ₹ lakh a year for a hired seller (scenario: the founder does not sell)

  /* --- overheads (₹ lakh, by year 2027..2032, at 2028 prices) --- */
  explore: [7.4, 0, 0, 0, 0, 0],      // 2027: tools and a small paid test of words (1.1, lane 3 §8), counsel on the questions that gate
                                      //   the idea (2), two visits on the ground (1.4), photographs (0.5), the founder's two flights (2.4)
  setup:   [0, 8, 0, 0, 0, 0],        // 2028: the company, registrations, contracts, insurance (v3.5 carried 17 before launch)
  mkt:     [0, 2, 5, 8, 10, 10],      // the site, photography, the letter, a little paid media
  travel:  [0, 5, 7, 8, 8, 8],         // meeting organisers and hosts; to 2029 it also holds the founder's flights to convene
         // meeting organisers and hosts abroad and in India
  admin:   [0, 5, 10, 16, 20, 22],    // office, accounts, legal, company insurance
  regTrain:[0, 0, 2, 4, 3, 3],         // the business's own registration, insurance and first-aid training, before 2030
  tech:    [0, 1, 3, 6, 8, 8],        // cloud and tools; the founder builds the software
  ledger:  [0, 1, 2, 2, 2, 2],        // the yearly public account of the keep, checked by an outside accountant
  capex:   [0, 2, 6, 8, 5, 5],        // safety kit, radios, fittings shared with host houses
  tax: 0.2517, buffer: 20,

  /* --- a kept house (off in the base) --- */
  house: null,                        // { year: 3, kind: 'lease' | 'managed' } = from October of that year index (3 = 2030)
  houseRefit: 120,                    // ₹ lakh, paid by the business under a lease; by the owner under a management contract
  houseRent: 0.20, houseRentManaged: 0.60,        // of the room value sold through the house. An owner who pays for the refit
                                                  //   keeps about what a villa manager would pass on (70% of rent; lane 3 §1, §7)
  houseMin: 30, houseMinManaged: 30,  // ₹ lakh a year at 2028 prices: the least rent
  houseFirst: 0.4,                    // share of the opening year's departures held in a house that opens in October
  houseStaff: 40,                     // ₹ lakh a year at 2028 wages
  houseVar: 2200,                     // ₹ a guest-night: food, laundry, power
  roomByYear: null,                   // revision C: a head-night of rooms and meals by year, 2027..2032, at 2028 prices, where the
                                      //   rate changes over time (a written week first, a season's allotment later)
  houseShare: 0.85                    // share of guest-nights held in the house (groups of 14 or fewer fit in twelve rooms)
                                      //   NONE of the house's terms has been quoted: every house case is a hypothesis.
};

function ext(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }
function at(arr, i) { return i < 0 ? 0 : arr[Math.min(i, arr.length - 1)]; }

/* direct cost of one departure at 2028 prices, before the keep, fees, refunds and selling. s = share of nights in a kept house */
function directCost(o, L, s, rent, g) {
  var hn = L.heads * L.nights + (L.extraRooms || 0);
  var rooms = hn * L.room * (1 - s) * (1 + o.gstRooms) + hn * s * (rent * L.room * (1 + o.gstRent) + o.houseVar);
  var day = (o.headTeacherOn || L.noTeacher) ? o.guides * o.guide : o.teacher + o.guides * o.guide;
  var fee = (g || 0) * (1 + (o.gstGround || 0));     // the partner's fee, with the GST on it where that is a cost (revision D)
  if (o.groundNoRooms) return rooms + (o.staffRooms * L.nights * o.staffRoom * (1 - s) * (1 + o.gstStaffRooms) + (L.nights + 1) * day
       + L.heads * L.nights * o.table + (L.travel || o.coach) + L.heads * (L.perHead || o.perGuest) + (L.extra || 0)) * (1 + fee);
  return (rooms + o.staffRooms * L.nights * o.staffRoom * (1 - s) * (1 + o.gstStaffRooms) + (L.nights + 1) * day
       + L.heads * L.nights * o.table + (L.travel || o.coach) + L.heads * (L.perHead || o.perGuest) + (L.extra || 0)) * (1 + fee);
}
/* a gathering, by the way it fills: 'own', 'body' or 'leader' */
function gathering(o, heads, how) {
  var full = heads * o.gwUsd * o.gwCouples * o.fx;
  if (how === 'leader') return { heads: heads, nights: o.gwNights, takings: heads * o.gwLeaderNet * o.fx, room: o.gwRoom,
    travel: o.gwTravel, perHead: o.gwPerHead, noTeacher: true, fees: o.gwLeaderFees, sell: 0, founderDays: 2 };
  return { heads: heads, nights: o.gwNights, takings: full, room: o.gwRoom, travel: o.gwTravel, perHead: o.gwPerHead,
    extra: o.gwVoices, extraRooms: o.gwExtraRooms, fees: o.gwFees, sell: how === 'body' ? o.gwBodyCut : o.gwOwnMkt,
    founderDays: o.gwNights + 1 };
}
function journey(o) {
  var out = Math.max(0, o.jrNights - 6);     // nights away from the valley (the caves, Mumbai) are bought at the list rate
  var adj = o.gstRoomsOut != null ? (1 + o.gstRoomsOut) / (1 + o.gstRooms) : 1;   // and at their own GST rate, where it differs
  return { heads: o.jrHeads, nights: o.jrNights, takings: o.jrHeads * o.jrUsd * o.gwCouples * o.fx,
    room: (o.gwRoom * 6 + o.jrRoomOut * adj * out) / o.jrNights, travel: o.jrTravel,
    perHead: o.jrPerHead, extra: o.gwVoices, extraRooms: o.jrExtraRooms, fees: o.gwFees, sell: o.jrCut, founderDays: o.jrNights + 1 };
}
function privateStay(o) {
  return { heads: o.pvHeads, nights: o.pvNights, takings: o.pvGroup, room: o.pvRoom, fees: o.pvFees, sell: o.pvSell, founderDays: o.pvFounderDays };
}

/* an institution's stay: a group that an account sends under a yearly agreement, with voices on two evenings */
function accountStay(o) {
  return { heads: o.acHeads, nights: o.acNights, takings: o.acHeads * o.acNights * o.acHeadNight, room: o.pvRoom,
    extra: o.acVoices, extraRooms: o.acExtraRooms, fees: o.pvFees, sell: o.acSell, founderDays: o.acFounderDays };
}

function runModel(opt) {
  var o = ext(BASE, opt || {});
  var years = [], cum = 0, low = 0, loss = 0;
  for (var i = 0; i < N; i++) {
    var e = Math.max(0, i - 1), pi = Math.pow(1 + o.costUp, e), pp = Math.pow(1 + o.priceUp, e), wi = Math.pow(1 + o.wageUp, e);
    var a = i - o.lag;
    var houseOn = o.house && i >= o.house.year, houseFrac = houseOn ? (i === o.house.year ? 0.25 : 1) : 0;
    var houseDeps = houseOn ? (i === o.house.year ? o.houseFirst : 1) : 0;
    var managed = o.house && o.house.kind === 'managed';
    var rent = managed ? o.houseRentManaged : o.houseRent, min = managed ? o.houseMinManaged : o.houseMin;
    // the year's room terms. Weeks taken: a gathering or a journey is one week of the house, a three-night stay half a week.
    var oy = o, wk = (at(o.gwN, a) + at(o.jrN, a) + 0.5 * (at(o.pvN, a) + at(o.acN, a))) * o.vol, allot = false;
    if (o.roomByYear) { var rm = at(o.roomByYear, i); oy = ext(oy, { gwRoom: rm, pvRoom: rm }); }
    else if (o.roomAuto) { var ra = o.roomAuto, rm2 = (i < ra.notBefore || wk <= ra.partFrom) ? ra.week
        : (wk >= ra.seasonFrom ? ra.season : ra.week - (ra.week - ra.season) * (wk - ra.partFrom) / (ra.seasonFrom - ra.partFrom));
      allot = rm2 !== ra.week; oy = ext(oy, { gwRoom: rm2, pvRoom: rm2 }); }
    if (oy.lowCap && oy.gwRoom * oy.roomShare * pi > oy.lowCap) oy = ext(oy, { gstRooms: 0.18 });   // the 5% line is fixed in rupees
    if (o.groundNoRoomsFrom != null && i >= o.groundNoRoomsFrom) oy = ext(oy, { groundNoRooms: true });
    var oo = ext(oy, { headTeacherOn: at(o.team.teacher.fte, i) >= 1 });
    var lines = [
      ext(gathering(oy, at(o.gwHeads, a), 'own'), { n: at(o.gwN, a) * o.gwMix.own, kind: 'gw' }),
      ext(gathering(oy, at(o.gwHeads, a), 'body'), { n: at(o.gwN, a) * o.gwMix.body, kind: 'gw' }),
      ext(gathering(oy, at(o.gwHeads, a), 'leader'), { n: at(o.gwN, a) * o.gwMix.leader, kind: 'gw' }),
      ext(privateStay(oy), { n: at(o.pvN, a), kind: 'pv' }),
      ext(journey(oy), { n: at(o.jrN, a), kind: 'jr', valleyNights: 6 }),
      ext(accountStay(oy), { n: at(o.acN, a), kind: 'ac' })
    ];
    var rev = 0, direct = 0, keep = 0, gn = 0, guests = 0, deps = 0, nights = 0, rentPaid = 0, revGw = 0, revPv = 0, gwWeeks = 0, jrs = 0, days = 0, revAc = 0, acs = 0;
    lines.forEach(function (L) {
      var n = L.n * o.vol; if (!n || !L.heads) return;
      var r = n * L.takings * o.price * pp / LAKH;
      var sh = o.houseShare * houseDeps * (L.valleyNights ? L.valleyNights / L.nights : 1);
      direct += n * directCost(oo, L, sh, rent, at(o.ground, i)) * pi / LAKH + r * (o.keep + L.fees + o.refunds + L.sell);
      keep += r * o.keep;
      rentPaid += n * (L.heads * L.nights + (L.extraRooms || 0)) * sh * rent * L.room * pi / LAKH;
      rev += r; guests += n * L.heads; gn += n * L.heads * L.nights; deps += n; nights += n * (L.valleyNights || L.nights);
      days += n * (L.founderDays || 0);
      if (L.kind === 'gw') { revGw += r; gwWeeks += n; } else if (L.kind === 'jr') { revGw += r; jrs += n; }
      else if (L.kind === 'ac') { revAc += r; acs += n; } else revPv += r;
    });
    var members = at(o.mbN, a) * o.vol, revMb = members * o.mbDues * pp / LAKH;
    rev += revMb; direct += revMb * o.mbServe;
    var revSp = at(o.sponsor, a) * o.vol * pp, revLic = at(o.licN, a) * o.vol * o.licFee * pp;
    rev += revSp + revLic; direct += revSp * (o.sponsorServe + o.keep) + revLic * o.licServe; keep += revSp * o.keep;
    days += at(o.licN, a) * o.vol * o.licFounderDays;
    if (allot && o.allotShort) direct += o.allotShort * 14 * 6 * oy.gwRoom * (1 + oy.gstRooms) * pi / LAKH;   // guaranteed weeks not filled
    if (houseFrac && min * houseFrac * pi > rentPaid) direct += (min * houseFrac * pi - rentPaid) * (1 + o.gstRent);
    if (i >= o.keepFrom) { var floor = o.keepFloor * pi; if (keep < floor) { direct += floor - keep; keep = floor; } }
    var people = 0, fte = 0;
    for (var r2 in o.team) { people += o.team[r2].cost * at(o.team[r2].fte, i) * wi; fte += at(o.team[r2].fte, i); }
    if (houseFrac) people += o.houseStaff * houseFrac * wi;
    if (o.seller && i >= 2) people += o.seller * wi;
    var over = (at(o.explore, i) + at(o.setup, i) + at(o.mkt, i) + at(o.travel, i) + at(o.admin, i) + at(o.regTrain, i)
              + at(o.tech, i) + at(o.ledger, i)) * pi;
    var capex = at(o.capex, i) + (o.house && i === o.house.year && !managed ? o.houseRefit : 0);
    var gp = rev - direct, op = gp - people - over;
    var share = op > 0 ? op * o.partnerShare : 0, income = op - share;        // the owner's income, before the founder is paid
    // The founder is paid only out of what the year earns. Cash below is BEFORE the founder is paid: it shows the capital
    // the venture needs if the founder takes nothing until it earns, and what there is to take once it does.
    var profit = income - capex, tax = 0;
    if (profit > 0) { var used = Math.min(loss, profit); loss -= used; tax = (profit - used) * o.tax; } else loss += -profit;
    var cash = income - capex;                                                 // before tax and before the founder is paid
    cum += cash; low = Math.min(low, cum);
    years.push({ year: START + i, rev: rev, gp: gp, gm: rev ? gp / rev : 0, people: people, over: over, income: income, capex: capex,
      cash: cash, cum: cum, low: low, guests: guests, gn: gn, deps: deps, nights: nights, keep: keep, revGw: revGw, revPv: revPv,
      revMb: revMb, gwWeeks: gwWeeks, fte: fte, taxIfKept: tax, members: members, jrs: jrs, abroad: gwWeeks * at(o.gwHeads, a) + jrs * o.jrHeads,
      days: days, acs: acs, revAc: revAc, revSp: revSp, revLic: revLic, wk: wk, room: oy.gwRoom });
  }
  // capital: the deepest point of cash before the founder is paid, plus a buffer; and what is at risk by the end of each stage
  return { years: years, o: o, capital: -low + o.buffer, at27: -years[0].cum, at28: -years[1].low, at29: -years[2].low,
    markYear: (years.filter(function (y) { return y.income >= MARK; })[0] || {}).year || null };
}

/* one departure at 2028 prices */
function unit(o, L, s, rent, g) {
  var r = L.takings, c = directCost(o, L, s || 0, rent || o.houseRent, g) + r * (o.keep + L.fees + o.refunds + L.sell);
  return { rev: r / LAKH, cost: c / LAKH, gp: (r - c) / LAKH, gm: (r - c) / r };
}

var ROUTE18 = { gstRooms: 0, gstStaffRooms: 0, gstRent: 0 };
var LEASE = { house: { year: 3, kind: 'lease' } }, MANAGED = { house: { year: 3, kind: 'managed' } };
var EARLY = { house: { year: 2, kind: 'managed' } };
var KIND = { houseRentManaged: 0.40, houseMinManaged: 0 };           // revision A's house terms: the owner takes 40%, no least rent
var DECIDED = { partnerShare: 0.10, team: ext(BASE.team, {
  manager: { cost: 30, fte: [0, 0.85, 1, 1, 1, 1] },                 // the operating partner of TEAM-05, on a share
  teacher: { cost: 20, fte: [0, 0.25, 1, 1, 1, 1] },                 // the head teacher from launch (TEAM-04)
  kitchen: { cost: 12, fte: [0, 0, 0.5, 1, 1, 1] } }) };
var NOKITCHEN = { team: ext(BASE.team, { kitchen: { cost: 12, fte: [0, 0, 0, 0, 0, 0] }, teacher: { cost: 20, fte: [0, 0, 0, 0, 0, 0] } }) };
var CIRCLE = { mbN: [0, 0, 30, 70, 110, 150] };                      // lane 4 §3: 150 to 200 members by year three to five
var CIRCLE220 = { mbN: [0, 0, 40, 100, 160, 220] };                  // above lane 4's range: an upside
var LIKELY = { gwN: [0, 1, 2, 3, 4, 5], gwHeads: [0, 11, 11, 12, 12, 12], pvN: [0, 1, 2, 4, 5, 6] };   // lane 4's reading of what is likely
/* the good case: most of a season's weeks sold by 2032, with the people that takes: a second on-site host and a second
   person for guests and organisers from 2031 */
var MANY = { gwN: [0, 2, 5, 10, 14, 16], team: ext(BASE.team, {
  second: { cost: 15, fte: [0, 0, 0, 0, 1, 1] }, guest: { cost: 12, fte: [0, 0, 0.5, 1, 2, 2] } }) };
var GOOD = ext(ext(MANY, MANAGED), CIRCLE);
var BLOCK = { gwRoom: 9700, pvRoom: 9700 };                          // rooms at the block rate lane 3 costed (no written quote exists)
var P35 = { gwUsd: 3500 }, P40 = { gwUsd: 4000 };
var SLOWP = { priceUp: 0.03 };                                       // prices rise 3% a year while costs rise 6% and wages 7%
var ALLOWN = { gwMix: { own: 1, body: 0, leader: 0 } }, ALLLEADER = { gwMix: { own: 0, body: 0, leader: 1 } };
var JOURNEYS = { jrN: [0, 0, 1, 2, 3, 4] };                          // ten-night journeys sold by partners abroad
/* "Stay small": the ground partner carries every departure in every year; no team beyond a half-time coordinator and
   half-time guest relations; no house; overheads kept low. A few gatherings a year and a few private stays. */
var SMALL = { gwN: [0, 1, 2, 3, 4, 5], gwHeads: [0, 12, 12, 12, 12, 12], pvN: [0, 1, 2, 4, 5, 6],
  ground: [0, 0.15, 0.15, 0.15, 0.15, 0.15],
  team: { host: { cost: 8, fte: [0, 0.25, 0.5, 0.5, 0.5, 0.5] }, guest: { cost: 12, fte: [0, 0, 0.25, 0.5, 0.5, 0.5] },
          accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.25, 0.25, 0.25] }, teacher: { cost: 20, fte: [0, 0, 0, 0, 0, 0] } },
  mkt: [0, 2, 3, 4, 4, 4], travel: [0, 5, 5, 4, 4, 4], admin: [0, 5, 7, 8, 8, 8], regTrain: [0, 0, 0, 0, 0, 0],
  tech: [0, 1, 2, 2, 2, 2], ledger: [0, 1, 1, 1, 1, 1], setup: [0, 5, 0, 0, 0, 0], capex: [0, 1, 1, 1, 1, 1], buffer: 5 };
var SCENARIOS = [
  ['THE MIDDLE: rooms bought, a ground partner to 2029, a team of 5 to 7 from 2030, no house', {}],
  ['The middle with no kitchen lead and no head teacher', NOKITCHEN],
  ['Likely demand (lane 4) with that team: 3 gatherings and 4 private stays in 2030, 5 and 6 in 2032', LIKELY],
  ['Volumes at 60%', { vol: 0.6 }],
  ['Volumes at 85%', { vol: 0.85 }],
  ['Everything a year late', { lag: 1 }],
  ['Gatherings at US$2,500 a head', { gwUsd: 2500 }],
  ['Gatherings at US$3,500 a head', P35],
  ['Gatherings at US$4,000 a head', P40],
  ['Prices rise 3% a year, costs 6%', SLOWP],
  ['Every gathering filled from our own list at the full price', ALLOWN],
  ['Every gathering brought by a leader at US$2,000 net', ALLLEADER],
  ['Leaders pay US$1,700 net', { gwLeaderNet: 1700 }],
  ['Rooms at the block rate of lane 3 (₹9,700 a head-night, not ₹11,500)', BLOCK],
  ['The 18% GST route (tax on rooms reclaimed; the guest pays 18% on top)', ROUTE18],
  ['The ground partner takes 30%, not 15%', { ground: [0, 0.30, 0.30, 0, 0, 0] }],
  ['The team as decided (TEAM-04, TEAM-05): operating partner on 10%, head teacher from launch', DECIDED],
  ['A hired seller from 2029 at ₹45 lakh (the founder does not sell)', { seller: 45 }],
  ['A circle of members: 30, 70, 110, 150 from 2029 at ₹40,000 a year', CIRCLE],
  ['A house under a management contract from Oct 2030 (owner refits, takes 60%, least ₹30 lakh)', MANAGED],
  ['A leased house from Oct 2030 (we refit for ₹1.2 crore; rent 20%, least ₹30 lakh)', LEASE],
  ['Journeys added: 1, 2, 3, 4 a year from 2029 (ten nights, US$4,800, sold by partners at 15%)', JOURNEYS],
  ['GOOD CASE: gatherings 10, 14, 16 from 2030, a managed house, a circle of 150, two more people', GOOD],
  ['Good case at 85% volume', ext(GOOD, { vol: 0.85 })],
  ['Good case, prices rise 3% a year', ext(GOOD, SLOWP)],
  ['Good case, no circle', ext(MANY, MANAGED)],
  ['Good case, no house and no circle', MANY],
  ['Good case, no house: rooms bought at the block rate (₹9,700)', ext(ext(MANY, CIRCLE), BLOCK)],
  ['Good case with a leased house', ext(ext(MANY, LEASE), CIRCLE)],
  ['Good case, every gathering from our own list', ext(GOOD, ALLOWN)],
  ['Good case with four journeys in place of four gatherings by 2032', ext(GOOD, { gwN: [0, 2, 4, 8, 11, 12], jrN: [0, 0, 1, 2, 3, 4] })],
  ['Good case at US$3,500 a head', ext(GOOD, P35)],
  ['Good case at US$3,500, the team as decided', ext(ext(GOOD, P35), DECIDED)],
  ['Good case at US$4,000 a head', ext(GOOD, P40)],
  ['UPSIDE: good case with the kind house terms (owner 40%, no floor) and 220 members', ext(ext(ext(MANY, MANAGED), CIRCLE220), KIND)],
  ['Upside at US$3,500 a head', ext(ext(ext(ext(MANY, MANAGED), CIRCLE220), KIND), P35)],
  ['STAY SMALL: likely demand, a ground partner in every year, no team to speak of, no house', SMALL],
  ['Stay small at US$2,500 a head', ext(SMALL, { gwUsd: 2500 })],
  ['Stay small at US$3,500 a head', ext(SMALL, P35)],
  ['Stay small, rooms at the block rate (₹9,700)', ext(SMALL, BLOCK)],
  ['Stay small, every gathering from our own list', ext(SMALL, ALLOWN)],
  ['Stay small, own list, block rate', ext(ext(SMALL, ALLOWN), BLOCK)],
  ['Stay small, half the departures', ext(SMALL, { vol: 0.5 })],
  ['Stay small, 8 gatherings and 8 private stays by 2032', ext(SMALL, { gwN: [0, 1, 3, 5, 7, 8], pvN: [0, 1, 3, 5, 7, 8] })]
];

/* ---------- round 2: the thin company (revisions C and D) ----------
   Revision B took the ground in house from 2030: a valley manager, a kitchen lead, a head teacher, the business's own
   registration. Round 2 asks what happens if it never does. A licensed partner runs the ground in EVERY year for a fee on
   everything it handles. The house is someone else's, taken at a written rate. A practice teacher is paid by the day. The
   company keeps only what it must own: the list, the standard, the hosts on site, guest relations, the accounts and, from
   mid-2030, an operations lead who manages the partner, the house and the hosts. From 2031, at high volumes, a second
   convener shares the weeks with the founder. */
var TERMS = { gstGround: 0.18, acSell: 0.08, acFounderDays: 2, pvFounderDays: 2 };       // revision D, in every round 2 case
var ZERO = [0, 0, 0, 0, 0, 0], LEAD = { cost: 15, fte: [0, 0, 0, 0.5, 1, 1] };
function THIN(fee, second) {
  var t = { host: { cost: 8, fte: [0, 0.25, 0.5, 1, 2, 2] }, guest: { cost: 12, fte: [0, 0, 0.5, 1, 1.5, 2] },
            accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.5, 0.5, 1] }, teacher: { cost: 20, fte: ZERO }, lead: LEAD };
  if (second) t.second = { cost: 25, fte: [0, 0, 0, 0, 1, 1] };
  return { ground: [0, fee, fee, fee, fee, fee], team: t, regTrain: ZERO, capex: [0, 1, 2, 2, 2, 2] };
}
var THINMID = { host: { cost: 8, fte: [0, 0.25, 0.5, 1, 1, 1.5] }, guest: { cost: 12, fte: [0, 0, 0.5, 0.5, 1, 1] },
                accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.25, 0.5, 0.5] }, teacher: { cost: 20, fte: ZERO }, lead: LEAD };
/* three levels of demand, each a guess. LOW is lane 4's reading of what is likely (the "stay small" volumes). */
var V_LOW  = { gwN: [0, 1, 2, 3, 4, 5], gwHeads: [0, 12, 12, 12, 12, 12], pvN: [0, 1, 2, 4, 5, 6] };
var V_MID  = { gwN: [0, 2, 3, 5, 7, 8], gwHeads: [0, 12, 12, 13, 13, 13], pvN: [0, 1, 2, 3, 4, 4], acN: [0, 0, 1, 3, 5, 6],
               jrN: [0, 0, 0, 1, 1, 2], sponsor: [0, 0, 0, 5, 8, 8] };
var V_HIGH = { gwN: [0, 2, 4, 7, 9, 10], gwHeads: [0, 12, 12, 13, 13, 13], pvN: [0, 1, 2, 3, 3, 3], acN: [0, 0, 2, 5, 8, 10],
               jrN: [0, 0, 1, 2, 3, 4], mbN: [0, 0, 30, 70, 110, 150], sponsor: [0, 0, 0, 5, 8, 10] };
/* rooms, from slow-build/10: one written week ₹8,700 a head-night; a season's allotment of twenty weeks ₹7,500; between
   twelve weeks and twenty the rate falls in a straight line (₹8,100 at sixteen weeks), a guess, so that no case gains
   or loses a whole year's rate by one gathering (slow-build/15-review.md). None is quoted. A small resort that
   bills each room at ₹7,500 or less carries 5% GST, not 18%: the line is fixed in rupees, so it is tested each year on the
   room's share (80%) of the head-night rate as costs rise; nights away from the valley stay at 18%. */
var BLOCK87 = { gwRoom: 8700, pvRoom: 8700 }, ALLOT75 = { gwRoom: 7500, pvRoom: 7500 };
var RESORT5 = { gstRooms: 0.05, gstRoomsOut: 0.18, lowCap: 7500 };
var ROOMS = { roomAuto: { week: 8700, season: 7500, partFrom: 12, seasonFrom: 20, notBefore: 3 } };   // the central terms
var STAGED = { roomAuto: null, roomByYear: [11500, 8700, 8700, 7500, 7500, 7500] };  // revision C: the season's rate from 2030 whatever the weeks
var FLAT = function (r) { return { roomAuto: null, roomByYear: null, gwRoom: r, pvRoom: r }; };
var AC35 = { acHeadNight: 35000 }, AC45 = { acHeadNight: 45000 };
function all() { var o = {}; for (var i = 0; i < arguments.length; i++) o = ext(o, arguments[i]); return o; }
var T_LOW  = all(SMALL, TERMS, ROOMS);                                   // thin at low demand: revision B's "stay small" on round 2's terms
var T_MID  = all(THIN(0.15), { team: THINMID }, V_MID, AC35, TERMS, ROOMS);
var T_HIGH = all(THIN(0.15, true), V_HIGH, AC35, TERMS, ROOMS);
var CONV = { cost: 25, fte: [0, 0, 0, 0, 1, 1] };                     // a second convener, as in the thin company at high demand
var OWN_MID = all(V_MID, AC35, TERMS, ROOMS);                            // the same demand with the business's own team from 2030
var OWN_HIGH = all(MANY, V_HIGH, AC35, TERMS, ROOMS, { team: ext(MANY.team, { conv: CONV }) });
/* the rule of the paper: thin until the partner's fee is more than a team would cost, then the ground comes in house.
   Here: thin to 2030, the business's own registration and team from 2031 (the operations lead becomes the valley manager) */
var IN31 = { ground: [0, 0.15, 0.15, 0.15, 0, 0], regTrain: [0, 0, 0, 2, 4, 3], capex: [0, 1, 2, 4, 6, 5], team: {
  manager: { cost: 18, fte: [0, 0, 0, 0, 1, 1] }, lead: { cost: 15, fte: [0, 0, 0, 0.5, 0, 0] },
  host: { cost: 8, fte: [0, 0.25, 0.5, 1, 2, 2] }, second: { cost: 15, fte: [0, 0, 0, 0, 1, 1] },
  guest: { cost: 12, fte: [0, 0, 0.5, 1, 2, 2] }, kitchen: { cost: 12, fte: [0, 0, 0, 0, 1, 1] },
  teacher: { cost: 20, fte: [0, 0, 0, 0, 1, 1] }, accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.5, 0.5, 1] }, conv: CONV } };
var T_HIGH_IN = all(T_HIGH, IN31);
/* the partner as a handler from 2030: the company sells in its own name, holds the house contract and its own registration
   (as revision B had from 2030), and pays the partner 25% on what the partner handles (the top half of "handlers add 15
   to 30%"), not 15% on everything. To 2029 the partner sells as principal, as in revision B. An estimate: nothing is quoted. */
var HANDLER = { ground: [0, 0.15, 0.15, 0.25, 0.25, 0.25], groundNoRoomsFrom: 3, regTrain: [0, 0, 2, 4, 3, 3] };

/* ---------- round 2: "a circle with a valley" (the independent strategist's shape, slow-build/12 §5) ----------
   Circles of twelve pay yearly dues, meet monthly with a working scientist or scholar, and spend one week a year in the
   valley (the "account stay" line, four nights at about cost). Open weeks, a patron and a journey sit beside them. The
   inputs are the strategist's own, kept as given (CIRCLE_C, CIRCLE_G, CIRCLE_L). The dues (₹1.7 lakh central, ₹2.4 lakh
   good) and the cost to serve (half) are untested. D() puts a case on revision D's terms: the tax on the partner's fee,
   the central room terms, gatherings of 13 at most, a second convener at ₹25 lakh, named support of ₹10 lakh at most. */
var CIRCLE_BASE = { pvN: ZERO, gwMix: { own: 0.6, body: 0, leader: 0.4 }, gwOwnMkt: 0.05, acFounderDays: 5, acNights: 4, acExtraRooms: 6 };
var CIRCLE_C = all(SMALL, CIRCLE_BASE, { team: { host: { cost: 8, fte: [0, 0.25, 0.5, 0.5, 0.5, 0.5] }, guest: { cost: 12, fte: [0, 0, 0.25, 0.5, 0.5, 0.5] },
    accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.25, 0.25, 0.25] }, teacher: { cost: 20, fte: ZERO }, coord: { cost: 10, fte: [0, 0.25, 0.5, 1, 1, 1] } },
  mbN: [4, 12, 24, 36, 48, 48], mbDues: 170000, mbServe: 0.5, acHeadNight: 32000, acN: [0, 0, 2, 3, 4, 4], gwN: [0, 1, 1, 2, 3, 3],
  gwHeads: [0, 12, 12, 12, 12, 12], sponsor: [0, 0, 5, 8, 8, 10], jrN: [0, 0, 0, 0, 1, 1] });
var CIRCLE_G = all(SMALL, CIRCLE_BASE, { team: { host: { cost: 8, fte: [0, 0.25, 0.5, 1, 1, 1] }, guest: { cost: 12, fte: [0, 0, 0.5, 0.5, 1, 1] },
    accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.25, 0.25, 0.25] }, teacher: { cost: 20, fte: ZERO }, coord: { cost: 10, fte: [0, 0.5, 1, 1, 1.5, 2] },
    second: { cost: 18, fte: [0, 0, 0, 0, 1, 1] } },
  mbN: [5, 18, 30, 44, 58, 72], mbDues: 240000, mbServe: 0.48, acHeadNight: 35000, gwRoom: 9700, pvRoom: 9700, acN: [0, 1, 2, 3, 5, 6],
  gwN: [0, 2, 2, 3, 4, 5], gwHeads: [0, 12, 12, 13, 13, 14], gwUsd: 3500, sponsor: [0, 5, 8, 12, 15, 20], jrN: [0, 0, 0, 1, 1, 2] });
var CIRCLE_L = all(SMALL, CIRCLE_BASE, { team: { host: { cost: 8, fte: [0, 0.25, 0.25, 0.25, 0.25, 0.25] }, guest: { cost: 12, fte: ZERO },
    accounts: { cost: 7, fte: [0, 0.1, 0.25, 0.25, 0.25, 0.25] }, teacher: { cost: 20, fte: ZERO }, coord: { cost: 10, fte: [0, 0.25, 0.25, 0.25, 0.25, 0.25] } },
  mbN: [3, 10, 12, 12, 12, 12], mbDues: 120000, mbServe: 0.45, acHeadNight: 32000, acN: [0, 0, 1, 1, 1, 1], gwN: [0, 1, 0, 0, 0, 0], sponsor: ZERO,
  mkt: [0, 1, 1, 1, 1, 1], travel: [0, 3, 2, 2, 2, 2], admin: [0, 3, 4, 4, 4, 4], setup: [0, 3, 0, 0, 0, 0] });
function D(c) { var t = ext(c.team, {}); if (t.second) t.second = { cost: 25, fte: t.second.fte };
  return all(c, { gstGround: 0.18 }, ROOMS, { team: t, gwHeads: c.gwHeads.map(function (h) { return Math.min(h, 13); }),
    sponsor: c.sponsor.map(function (x) { return Math.min(x, 10); }) }); }

/* what it takes: the fewest gatherings in a year that pay the mark in that year, other things as given. The team and
   the overheads are held as planned, so these counts are floors. */
function needed(opt, yi) {
  for (var g = 1; g <= 40; g++) {
    var gw = (ext(BASE, opt || {})).gwN.slice(); gw[yi] = g;
    var heads = (ext(BASE, opt || {})).gwHeads.slice(); heads[yi] = 14;
    var x = runModel(ext(opt || {}, { gwN: gw, gwHeads: heads }));
    if (x.years[yi].income >= MARK) return g;
  }
  return null;
}

function f(x, d) { var s = (Math.abs(x) < 0.5 && !d ? 0 : x).toFixed(d || 0); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',').replace('-', '−'); }

if (require.main === module) {
  var md = process.argv.indexOf('--md') >= 0, m = runModel({}), o = m.o;
  function table(H, R) {
    if (md) { console.log('| ' + H.join(' | ') + ' |'); console.log('|' + H.map(function () { return '---'; }).join('|') + '|'); R.forEach(function (r) { console.log('| ' + r.join(' | ') + ' |'); }); console.log(''); return; }
    var w = H.map(function (h, j) { return Math.max(h.length, Math.max.apply(null, R.map(function (r) { return String(r[j]).length; }))); });
    function line(r) { return r.map(function (c, j) { return j ? String(c).padStart(w[j]) : String(c).padEnd(w[j]); }).join('  '); }
    console.log(line(H)); R.forEach(function (r) { console.log(line(r)); }); console.log('');
  }
  var H1 = ['Year', 'Revenue', 'Gross profit', 'Margin', 'People', 'Overheads', "Owner's income", 'Capex', 'Cash, running total', 'Gatherings', 'Private stays', 'Guests', 'From abroad', 'Members', 'Nights taken', 'Founder on site (days)', 'Team (FTE)', 'The keep'];
  var R1 = function (mm) { return mm.years.map(function (y) { return [y.year, f(y.rev), f(y.gp), Math.round(y.gm * 100) + '%', f(y.people), f(y.over), f(y.income), f(y.capex), f(y.cum), f(y.gwWeeks), f(y.deps - y.gwWeeks - y.jrs - y.acs), f(y.guests), f(y.abroad), f(y.members), f(y.nights), f(y.days), f(y.fte, 1), f(y.keep, 1)]; }); };
  var G = function (opt, heads, s, rent, gr, how) { var oo = ext(o, opt || {}); return unit(oo, gathering(oo, heads, how || 'own'), s || 0, rent, gr); };
  var mixU = (function () { var a = G({}, 14), b = G({}, 14, 0, 0, 0, 'body'), c = G({}, 14, 0, 0, 0, 'leader'), mx = o.gwMix, u = {};
    ['rev', 'cost', 'gp'].forEach(function (k) { u[k] = mx.own * a[k] + mx.body * b[k] + mx.leader * c[k]; }); u.gm = u.gp / u.rev; return u; })();
  var FOUND = { gwOwnMkt: 0 };                                   // sold through the founder's own circles: no selling cost
  var units = [
    ['Gathering of 14 from our own list at US$3,000, rooms bought', G({}, 14)],
    ['Gathering of 14 brought by a body abroad (full price, the body takes 10%)', G({}, 14, 0, 0, 0, 'body')],
    ['A leader\'s week: 14 people at US$2,000 net (no voices, no day teacher, no room for the founder)', G({}, 14, 0, 0, 0, 'leader')],
    ['A leader\'s week at US$1,700 net', G({ gwLeaderNet: 1700 }, 14, 0, 0, 0, 'leader')],
    ['The year\'s mix: 40% own list, 30% a body, 30% a leader', mixU],
    ['Gathering of 12 from our own list', G({}, 12)],
    ['Own list, 14, rooms at the block rate of lane 3 (₹9,700)', G(BLOCK, 14)],
    ['Own list, 14, at US$3,500', G(P35, 14)],
    ['Own list, 14, at US$4,000', G(P40, 14)],
    ['Own list, 14, in a managed house (owner takes 60%)', G({}, 14, o.houseShare, o.houseRentManaged)],
    ['Own list, 14, in a managed house on the kind terms (owner takes 40%)', G({}, 14, o.houseShare, 0.40)],
    ['Own list, 14, in a leased house (rent 20%)', G({}, 14, o.houseShare, o.houseRent)],
    ['A leader\'s week in a managed house (owner takes 60%)', G({}, 14, o.houseShare, o.houseRentManaged, 0, 'leader')],
    ['THE FOUNDING GATHERING: 12 guests, a ground partner at 15%, sold through the founder\'s circles (no selling cost)', G(FOUND, 12, 0, 0, 0.15)],
    ['The founding gathering with 10 guests', G(FOUND, 10, 0, 0, 0.15)],
    ['The founding gathering with 8 guests', G(FOUND, 8, 0, 0, 0.15)],
    ['The founding gathering with 12 guests at US$2,500', G(ext(FOUND, { gwUsd: 2500 }), 12, 0, 0, 0.15)],
    ['The founding gathering with 12 guests, rooms at the block rate', G(ext(FOUND, BLOCK), 12, 0, 0, 0.15)],
    ['Journey: 14 people, 10 nights, US$4,800, sold by a partner at 15%', unit(o, journey(o))],
    ['Journey at US$5,500', unit(ext(o, { jrUsd: 5500 }), journey(ext(o, { jrUsd: 5500 })))],
    ['Private stay: 11 people, 3 nights, ₹9.72 lakh a group', unit(o, privateStay(o))],
    ['Private stay in a managed house (owner takes 60%)', unit(o, privateStay(o), o.houseShare, o.houseRentManaged)]
  ];
  var H2 = ['One departure (2028 prices, net of GST)', 'Revenue', 'Direct cost', 'Gross profit', 'Margin'];
  var R2 = units.map(function (u) { return [u[0], f(u[1].rev, 2), f(u[1].cost, 2), f(u[1].gp, 2), Math.round(u[1].gm * 100) + '%']; });
  var H3 = ['Case', 'Capital needed', 'At risk by end 2027 / 2028 / 2029', 'Revenue 2030 / 2032', "Owner's income 2028 / 29 / 30 / 31 / 32", 'Sum 2027 to 2032', 'Mark reached', 'Gatherings 2030 / 2032', 'From abroad 2032', 'Nights taken 2032'];
  var R3 = SCENARIOS.map(function (s) { var x = runModel(s[1]), y = x.years;
    return [s[0], f(x.capital), f(x.at27) + ' / ' + f(x.at28) + ' / ' + f(x.at29), f(y[3].rev) + ' / ' + f(y[5].rev),
      [1, 2, 3, 4, 5].map(function (i) { return f(y[i].income); }).join(' / '), f(y.reduce(function (t, z) { return t + z.income; }, 0)),
      x.markYear || 'not by 2032', f(y[3].gwWeeks) + ' / ' + f(y[5].gwWeeks), f(y[5].abroad), f(y[5].nights)]; });
  var h = md ? '## ' : '== ';
  if (md) console.log('# Model v4.2 exploration, revision D, "the slow build": outputs\n\nGenerated by `node planning/model-v42.js --md`. An exploration, not the base case. ₹ lakh. Prices net of GST. Dollar prices are in 2028 money and rise 6% a year at ₹88. "Owner\'s income" is what the business earns in the year before the founder is paid and before tax on profit; the mark is ₹132 lakh. Every volume and price is a guess until guests have paid.\n');
  console.log(h + 'The middle. Capital needed ' + f(m.capital) + ' (deepest cash point before the founder is paid, plus a buffer of ' + o.buffer + ').\n');
  table(H1, R1(m));
  var gd = runModel(GOOD);
  console.log(h + 'The good case. Capital needed ' + f(gd.capital) + '.\n'); table(H1, R1(gd));
  var sm = runModel(SMALL);
  console.log(h + 'Stay small. Capital needed ' + f(sm.capital) + '.\n'); table(H1, R1(sm));
  console.log(h + 'One departure\n'); table(H2, R2);
  console.log(h + 'Scenarios\n'); table(H3, R3);
  var H4 = ['What it takes: gatherings of 14 needed in the year to pay the mark that year (floors)', '2030', '2031', '2032'];
  var cases = [
    ['Rooms bought, the year\'s mix, US$3,000', {}], ['Rooms bought, all from our own list, US$3,000', ALLOWN],
    ['Rooms bought, own list, US$3,500', ext(ALLOWN, P35)], ['Rooms bought, own list, US$4,000', ext(ALLOWN, P40)],
    ['Rooms at the block rate, own list, US$3,000', ext(ALLOWN, BLOCK)], ['Rooms at the block rate, own list, US$3,500', ext(ext(ALLOWN, BLOCK), P35)],
    ['A managed house from Oct 2029 (owner 60%, least ₹30 lakh), own list, US$3,500', ext(ext(EARLY, ALLOWN), P35)],
    ['A managed house from Oct 2029, own list, US$4,000', ext(ext(EARLY, ALLOWN), P40)],
    ['A managed house from Oct 2029, the year\'s mix, US$3,500, a circle of 150', ext(ext(EARLY, P35), CIRCLE)],
    ['A leased house from Oct 2029, own list, US$3,500', ext(ext({ house: { year: 2, kind: 'lease' } }, ALLOWN), P35)]
  ];
  var R4 = cases.map(function (c) { return [c[0]].concat([3, 4, 5].map(function (yi) { var n = needed(c[1], yi); return n ? String(n) : 'more than 40'; })); });
  console.log(h + 'What it takes (private stays and the team as in the middle case; a season of good weather holds about 20 weeks)\n'); table(H4, R4);

  /* ---------- round 2 (revisions C and D): the structure directions folded in ---------- */
  console.log(h + 'ROUND 2 (revision D). Everything above is revision B, unchanged. Below: the thin company, and what each structure direction adds.\n');
  var o2 = ext(o, TERMS);
  var A = function (opt, s2, rent, gr) { var oo = ext(o2, opt || {}); return unit(oo, accountStay(oo), s2 || 0, rent || oo.houseRent, gr); };
  var G2 = function (opt, heads, gr, how) { var oo = ext(o2, opt || {}); return unit(oo, gathering(oo, heads, how || 'own'), 0, 0, gr); };
  var units2 = [
    ['Gathering of 14 from our own list, US$3,000, rooms bought (₹11,500), no partner (revision B)', G2({}, 14)],
    ['The same, rooms at a written week\'s rate (₹8,700)', G2(BLOCK87, 14)],
    ['The same, rooms at ₹8,100 (sixteen weeks a year)', G2(FLAT(8100), 14)],
    ['The same, rooms at a season\'s rate (₹7,500)', G2(ALLOT75, 14)],
    ['The same in a small resort that bills each room at 5% GST', G2(all(ALLOT75, RESORT5), 14)],
    ['Gathering of 13, rooms at ₹8,700, a ground partner at 15% and the tax on its fee', G2(BLOCK87, 13, 0.15)],
    ['The same at ₹8,100', G2(FLAT(8100), 13, 0.15)],
    ['The same at ₹7,500', G2(ALLOT75, 13, 0.15)],
    ['The same at ₹8,700 with the partner at 25%', G2(BLOCK87, 13, 0.25)],
    ['The same at ₹8,700, the partner\'s 15% on everything but the rooms', G2(all(BLOCK87, { groundNoRooms: true }), 13, 0.15)],
    ['A leader\'s week, 13 at US$2,000 net, rooms at ₹8,700, the partner at 15%', G2(BLOCK87, 13, 0.15, 'leader')],
    ['A company\'s stay: 12 people, 3 nights, ₹30,000 a head-night, rooms at ₹8,700, the partner at 15%', A(all(BLOCK87, { acHeadNight: 30000 }), 0, 0, 0.15)],
    ['The same at ₹35,000', A(all(BLOCK87, AC35), 0, 0, 0.15)],
    ['The same at ₹40,000', A(all(BLOCK87, { acHeadNight: 40000 }), 0, 0, 0.15)],
    ['At ₹35,000, rooms bought (₹11,500)', A(AC35, 0, 0, 0.15)],
    ['At ₹35,000, rooms at ₹7,500', A(all(ALLOT75, AC35), 0, 0, 0.15)],
    ['The founding gathering: 12 guests, the partner at 15% with tax, no selling cost, rooms bought (₹11,500)', G2(FOUND, 12, 0.15)],
    ['The founding gathering, rooms at ₹9,700', G2(all(FOUND, BLOCK), 12, 0.15)],
    ['The founding gathering, rooms at ₹8,700', G2(all(FOUND, BLOCK87), 12, 0.15)],
    ['The founding gathering with 10 guests, rooms at ₹8,700', G2(all(FOUND, BLOCK87), 10, 0.15)]
  ];
  table(H2, units2.map(function (u) { return [u[0], f(u[1].rev, 2), f(u[1].cost, 2), f(u[1].gp, 2), Math.round(u[1].gm * 100) + '%']; }));
  console.log('Named support of ₹8 lakh a year leaves about ₹' + f(8 * (1 - o.sponsorServe - o.keep), 1) + ' lakh. One licensee pays about ₹' + f(o.licFee, 1) + ' lakh a year and leaves ₹' + f(o.licFee * (1 - o.licServe), 1) + ' lakh (an estimate; no licence is expected before 2031). The partner\'s fee on one gathering of 13 at ₹8,700: ₹' + f((G2(BLOCK87, 13).gp - G2(BLOCK87, 13, 0.15).gp), 2) + ' lakh with the tax on it.\n');

  var H5 = ['Case', 'Capital needed', "Owner's income 2028 / 29 / 30 / 31 / 32", 'Sum 2027 to 2032', 'Mark reached', 'Revenue 2032', 'Guests from abroad 2032', 'Nights taken 2032', 'Founder on site 2032 (days)', 'People 2032', 'At risk by end 2027 / 28 / 29'];
  var R5 = function (list) { return list.map(function (c) { var x = runModel(c[1]), y = x.years;
    return [c[0], f(x.capital), [1, 2, 3, 4, 5].map(function (i) { return f(y[i].income); }).join(' / '), f(y.reduce(function (t, z) { return t + z.income; }, 0)),
      x.markYear || 'not by 2032', f(y[5].rev), f(y[5].abroad), f(y[5].nights), f(y[5].days), f(y[5].people), f(x.at27) + ' / ' + f(x.at28) + ' / ' + f(x.at29)]; }); };
  var FEE25 = { ground: [0, 0.25, 0.25, 0.25, 0.25, 0.25] }, LIST = FLAT(11500);
  console.log(h + 'The thin company against the business\'s own team, at three levels of demand\n');
  console.log('Low: 5 gatherings and 6 private stays by 2032 (revision B\'s "stay small"). Middle: 8 gatherings of 13, 2 journeys, 6 company stays at ₹35,000 a head-night, 4 private stays, named support of ₹8 lakh. High: 10 gatherings of 13, 4 journeys, 10 company stays, 3 private stays, 150 members, named support of ₹10 lakh. "Thin" = a licensed partner runs the ground in every year for 15% of everything it handles, plus the 18% tax on that fee; hosts, guest relations, accounts and (from mid-2030, not at low demand) an operations lead are the only staff; at high demand a second convener from 2031. "The central room terms" = ₹8,700 a head-night up to twelve weeks of the house taken in a year, falling in a straight line to ₹7,500 at twenty weeks (₹8,100 at sixteen).\n');
  table(H5, R5([
    ['LOW, thin, rooms bought at ₹11,500', all(T_LOW, LIST)],
    ['LOW, thin, rooms at ₹9,700', all(T_LOW, FLAT(9700))],
    ['LOW, thin, the central room terms (₹8,700 throughout)', T_LOW],
    ['LOW, thin, central rooms, with two company stays and named support from 2030', all(T_LOW, AC35, { acN: [0, 0, 0, 1, 2, 2], sponsor: [0, 0, 0, 5, 8, 8] })],
    ['MIDDLE, thin, rooms bought at ₹11,500', all(T_MID, LIST)],
    ['MIDDLE, thin, rooms at ₹9,700', all(T_MID, FLAT(9700))],
    ['MIDDLE, thin, rooms at ₹8,700 in every year', all(T_MID, FLAT(8700))],
    ['MIDDLE, thin, the central room terms', T_MID],
    ['MIDDLE, thin, the season\'s rate (₹7,500) from 2030 whatever the weeks (revision C\'s terms)', all(T_MID, STAGED)],
    ['MIDDLE, the business\'s own team from 2030, the central room terms', OWN_MID],
    ['MIDDLE, thin, the partner as a handler from 2030 (25% on what it handles; our own registration)', all(T_MID, HANDLER)],
    ['MIDDLE, thin, the partner\'s 15% on everything but the rooms in every year', all(T_MID, { groundNoRooms: true })],
    ['MIDDLE, round 1\'s structure: own team from 2030, rooms bought at ₹11,500', all(OWN_MID, LIST)],
    ['HIGH, thin, rooms bought at ₹11,500', all(T_HIGH, LIST)],
    ['HIGH, thin, rooms at ₹9,700', all(T_HIGH, FLAT(9700))],
    ['HIGH, thin, rooms at ₹8,700 in every year', all(T_HIGH, FLAT(8700))],
    ['HIGH, thin, the central room terms', T_HIGH],
    ['HIGH, thin, the season\'s rate (₹7,500) from 2030 whatever the weeks (revision C\'s terms)', all(T_HIGH, STAGED)],
    ['HIGH, the business\'s own team from 2030, the central room terms', OWN_HIGH],
    ['HIGH, thin to 2030, then the ground in house from 2031, the central room terms', T_HIGH_IN],
    ['HIGH, thin, the partner as a handler from 2030 (25% on what it handles; our own registration)', all(T_HIGH, HANDLER)],
    ['HIGH, thin, the partner\'s 15% on everything but the rooms in every year', all(T_HIGH, { groundNoRooms: true })],
    ['HIGH, round 1\'s structure: own team, a managed house from October 2030 (owner 60%, least ₹30 lakh), other rooms at ₹11,500', all(OWN_HIGH, LIST, MANAGED)],
    ['HIGH, own team in a managed house on the kinder terms (owner 40%, least ₹15 lakh), other rooms on the central terms', all(OWN_HIGH, MANAGED, { houseRentManaged: 0.40, houseMinManaged: 15 })]
  ]));
  var wkRow = function (label, opt) { var y = runModel(opt).years; return [label].concat([1, 2, 3, 4, 5].map(function (i) { return f(y[i].wk, 1) + ' weeks, ₹' + f(y[i].room); })); };
  var feeRow = function (label, opt) { var w = runModel(opt).years, z = runModel(all(opt, { ground: ZERO })).years;
    return [label].concat([1, 2, 3, 4, 5].map(function (i) { return f(z[i].income - w[i].income); })); };
  table(['The partner\'s fee, with the tax on it (₹ lakh)', '2028', '2029', '2030', '2031', '2032'], [
    feeRow('Low', T_LOW), feeRow('Middle', T_MID), feeRow('High', T_HIGH),
    feeRow('Middle, the partner as a handler from 2030', all(T_MID, HANDLER)),
    feeRow('High, the partner as a handler from 2030', all(T_HIGH, HANDLER))]);
  var pplRow = function (label, opt) { var w = runModel(opt).years; return [label].concat([1, 2, 3, 4, 5].map(function (i) { return f(w[i].people) + ' (' + f(w[i].fte, 1) + ')'; })); };
  table(['People: cost in ₹ lakh (full-time equivalents)', '2028', '2029', '2030', '2031', '2032'], [
    pplRow('Low, thin', T_LOW), pplRow('Middle, thin', T_MID), pplRow('Middle, own team', OWN_MID), pplRow('High, thin', T_HIGH), pplRow('High, own team', OWN_HIGH)]);
  table(['Weeks of the house taken, and the room rate that follows', '2028', '2029', '2030', '2031', '2032'],
    [wkRow('Low', T_LOW), wkRow('Middle', T_MID), wkRow('High', T_HIGH)]);

  console.log(h + 'A circle with a valley (the independent strategist\'s shape; dues and cost to serve are untested)\n');
  var H7 = ['Case', 'Capital needed', "Owner's income 2027 / 28 / 29 / 30 / 31 / 32", 'Mark reached', 'Members 2032', 'Dues 2032', 'Departures 2032', 'Revenue 2032', 'Founder in the valley 2032 (days)', 'At risk by end 2027 / 28 / 29'];
  var R7 = function (list) { return list.map(function (c) { var x = runModel(c[1]), y = x.years;
    return [c[0], f(x.capital), y.map(function (z) { return f(z.income); }).join(' / '), x.markYear || 'not by 2032', f(y[5].members), f(y[5].revMb), f(y[5].deps), f(y[5].rev), f(y[5].days), f(x.at27) + ' / ' + f(x.at28) + ' / ' + f(x.at29)]; }); };
  table(H7, R7([
    ['Central, as the strategist ran it: 48 members at ₹1.7 lakh, 8 departures, rooms bought at ₹11,500', CIRCLE_C],
    ['Central, on revision D\'s terms (the tax on the partner\'s fee; rooms at ₹8,700)', D(CIRCLE_C)],
    ['Central on the tested terms: revision D\'s terms, dues at ₹1.2 lakh, cost to serve 60% of dues', all(D(CIRCLE_C), { mbDues: 120000, mbServe: 0.6 })],
    ['The same with an operations lead from mid-2030 (₹15 lakh)', all(D(CIRCLE_C), { mbDues: 120000, mbServe: 0.6, team: ext(CIRCLE_C.team, { lead: LEAD }) })],
    ['Central on revision D\'s terms, dues at ₹1.2 lakh', all(D(CIRCLE_C), { mbDues: 120000 })],
    ['Central on those terms, two circles only (24 members)', all(D(CIRCLE_C), { mbN: [4, 12, 24, 24, 24, 24] })],
    ['Central on those terms, cost to serve 60% of dues, not 50%', all(D(CIRCLE_C), { mbServe: 0.6 })],
    ['Central on those terms, no circle at all (the same weeks, sold without members)', all(D(CIRCLE_C), { mbN: ZERO, gwOwnMkt: 0.10 })],
    ['Good, as the strategist ran it: 72 members at ₹2.4 lakh, 13 departures at US$3,500, rooms at ₹9,700', CIRCLE_G],
    ['Good, on revision D\'s terms', D(CIRCLE_G)],
    ['Good on those terms, dues at ₹1.7 lakh', all(D(CIRCLE_G), { mbDues: 170000 })],
    ['Good on those terms, gatherings at US$3,000', all(D(CIRCLE_G), { gwUsd: 3000 })],
    ['Low, as the strategist ran it: one circle of 12 at ₹1.2 lakh, one members\' week a year', CIRCLE_L],
    ['The thin company at middle demand with a circle beside it (48 members at ₹1.7 lakh, a coordinator)', all(T_MID, { mbN: [4, 12, 24, 36, 48, 48], mbDues: 170000, mbServe: 0.5, team: ext(THINMID, { coord: { cost: 10, fte: [0, 0.25, 0.5, 1, 1, 1] } }) })]
  ]));

  console.log(h + 'What moves the thin company (from the central case)\n');
  var noLead = function (base) { var t = ext(base.team, {}); delete t.lead; return { team: t }; };
  var sens = [
    ['As it stands', {}],
    ['Rooms bought at ₹11,500', LIST],
    ['Rooms at ₹9,700 in every year', FLAT(9700)],
    ['Rooms at ₹8,700 in every year (no allotment)', FLAT(8700)],
    ['The season\'s rate (₹7,500) from 2030 whatever the weeks', STAGED],
    ['An allotment with two guaranteed weeks unfilled each year', { allotShort: 2 }],
    ['A small resort that bills each room at 5% GST', RESORT5],
    ['The partner takes 20%', { ground: [0, 0.20, 0.20, 0.20, 0.20, 0.20] }],
    ['The partner takes 25%', FEE25],
    ['The partner as a handler from 2030: 25% on what it handles, our own registration', HANDLER],
    ['The same at 30%', all(HANDLER, { ground: [0, 0.15, 0.15, 0.30, 0.30, 0.30] })],
    ['The partner\'s 15% on everything but the rooms in every year', { groundNoRooms: true }],
    ['No tax falls on the partner\'s fee', { gstGround: 0 }],
    ['No operations lead (the founder manages the partner and the house)', noLead],
    ['An operations lead at ₹20 lakh, not ₹15 lakh', function (base) { return { team: ext(base.team, { lead: { cost: 20, fte: LEAD.fte } }) }; }],
    ['One gathering fewer in every year', function (base) { return { gwN: base.gwN.map(function (g) { return Math.max(0, g - 1); }) }; }],
    ['Gatherings fill to 14, not 13', { gwHeads: [0, 12, 12, 13, 14, 14] }],
    ['Gatherings at US$2,500', { gwUsd: 2500 }],
    ['Gatherings at US$3,500', P35],
    ['Gatherings at US$4,000', P40],
    ['Company stays at ₹30,000 a head-night', { acHeadNight: 30000 }],
    ['Company stays at ₹40,000 a head-night', { acHeadNight: 40000 }],
    ['No company stays', { acN: ZERO }],
    ['No journeys', { jrN: ZERO }],
    ['No named support and no members', { sponsor: ZERO, mbN: ZERO }],
    ['Prices rise 3% a year, costs 6%', SLOWP],
    ['Volumes at 85%', { vol: 0.85 }],
    ['Volumes at 60%', { vol: 0.6 }],
    ['Everything a year late', { lag: 1 }],
    ['Every gathering a leader\'s week at US$2,000 net', ALLLEADER],
    ['Every gathering from our own list', ALLOWN],
    ['Licences: one house in 2031, three in 2032', { licN: [0, 0, 0, 0, 1, 3] }],
    ['A smaller office: admin ₹12 lakh, not ₹22 lakh, in 2032', { admin: [0, 5, 8, 10, 12, 12] }]
  ];
  var H6 = ['Change', 'Middle demand: 2030 / 2031 / 2032', 'Capital', 'High demand: 2030 / 2031 / 2032', 'Capital ', 'Mark'];
  table(H6, sens.map(function (c) { var ov = function (base) { return typeof c[1] === 'function' ? c[1](base) : c[1]; };
    var a1 = runModel(all(T_MID, ov(T_MID))), b1 = runModel(all(T_HIGH, ov(T_HIGH)));
    return [c[0], [3, 4, 5].map(function (i) { return f(a1.years[i].income); }).join(' / '), f(a1.capital),
      [3, 4, 5].map(function (i) { return f(b1.years[i].income); }).join(' / '), f(b1.capital), b1.markYear || a1.markYear || 'not by 2032']; }));

  console.log(h + 'What it takes to pay the mark in a given year (price a head in 2028 dollars, or one flat room rate)\n');
  var needP = function (base, yi) { for (var p2 = 2500; p2 <= 9000; p2 += 25) { if (runModel(all(base, { gwUsd: p2 })).years[yi].income >= MARK) return 'US$' + f(p2); } return 'over US$9,000'; };
  var needR = function (base, yi) { for (var r3 = 11500; r3 >= 3000; r3 -= 50) { if (runModel(all(base, FLAT(r3))).years[yi].income >= MARK) return '₹' + f(r3); } return 'under ₹3,000'; };
  var needA = function (base, yi) { for (var q = 30000; q <= 120000; q += 500) { if (runModel(all(base, { acHeadNight: q })).years[yi].income >= MARK) return '₹' + f(q); } return 'over ₹1.2 lakh'; };
  table(['Case', '2030', '2031', '2032'], [
    ['High demand, central rooms: price a head needed'].concat([3, 4, 5].map(function (yi) { return needP(T_HIGH, yi); })),
    ['High demand, rooms at ₹9,700: price needed'].concat([3, 4, 5].map(function (yi) { return needP(all(T_HIGH, FLAT(9700)), yi); })),
    ['High demand, the 5% resort: price needed'].concat([3, 4, 5].map(function (yi) { return needP(all(T_HIGH, RESORT5), yi); })),
    ['Middle demand, central rooms: price needed'].concat([3, 4, 5].map(function (yi) { return needP(T_MID, yi); })),
    ['High demand, the partner as a handler from 2030: price needed'].concat([3, 4, 5].map(function (yi) { return needP(all(T_HIGH, HANDLER), yi); })),
    ['Middle demand, the partner as a handler from 2030: price needed'].concat([3, 4, 5].map(function (yi) { return needP(all(T_MID, HANDLER), yi); })),
    ['High demand at US$3,000: one flat room rate needed'].concat([3, 4, 5].map(function (yi) { return needR(T_HIGH, yi); })),
    ['High demand at US$3,500: one flat room rate needed'].concat([3, 4, 5].map(function (yi) { return needR(all(T_HIGH, P35), yi); })),
    ['High demand at US$3,000, central rooms: company price a head-night needed'].concat([3, 4, 5].map(function (yi) { return needA(T_HIGH, yi); }))
  ]);

  console.log(h + 'From revision B\'s good case to the thin company at high demand, a step at a time (owner\'s income 2032)\n');
  var steps = [
    ['Revision B\'s good case: 16 gatherings, a managed house (owner 60%), 150 members, a team of 9', GOOD],
    ['The same demand with no house: rooms bought at ₹11,500, the business\'s own team', all(MANY, CIRCLE)],
    ['Rooms at ₹9,700', all(MANY, CIRCLE, BLOCK)],
    ['The tax on the partner\'s fee in 2028 and 2029; gatherings of 13, not 14', all(MANY, CIRCLE, BLOCK, TERMS, { gwHeads: V_HIGH.gwHeads })],
    ['The thin company in place of the team (a partner at 15%, an operations lead, a second convener from 2031)', all(THIN(0.15, true), { gwN: MANY.gwN, gwHeads: V_HIGH.gwHeads }, CIRCLE, BLOCK, TERMS)],
    ['Six of the 16 gatherings become 4 journeys and 10 company stays at ₹35,000; 3 private stays in place of 10', all(T_HIGH, FLAT(9700), { sponsor: ZERO })],
    ['Named support of ₹10 lakh a year', all(T_HIGH, FLAT(9700))],
    ['Rooms at ₹8,700', all(T_HIGH, FLAT(8700))],
    ['The central room terms (falling from twelve weeks to ₹7,500 at twenty)', T_HIGH]
  ];
  var prev = null;
  table(['Step', "Owner's income 2030 / 2031 / 2032", 'Change in 2032', 'Capital'], steps.map(function (c) { var x = runModel(c[1]), y = x.years, d = prev === null ? '' : f(y[5].income - prev); prev = y[5].income;
    return [c[0], [3, 4, 5].map(function (i) { return f(y[i].income); }).join(' / '), d, f(x.capital)]; }));
}

module.exports = { runModel: runModel, BASE: BASE, SCENARIOS: SCENARIOS, MARK: MARK, ROUTE18: ROUTE18, LEASE: LEASE, MANAGED: MANAGED,
  EARLY: EARLY, KIND: KIND, DECIDED: DECIDED, NOKITCHEN: NOKITCHEN, CIRCLE: CIRCLE, CIRCLE220: CIRCLE220, MANY: MANY, GOOD: GOOD,
  LIKELY: LIKELY, SMALL: SMALL, BLOCK: BLOCK, P35: P35, P40: P40, SLOWP: SLOWP, ALLOWN: ALLOWN, ALLLEADER: ALLLEADER, JOURNEYS: JOURNEYS,
  needed: needed, ext: ext, unit: unit, gathering: gathering, journey: journey, privateStay: privateStay,
  accountStay: accountStay, f: f, THIN: THIN, THINMID: THINMID, V_LOW: V_LOW, V_MID: V_MID, V_HIGH: V_HIGH, AC35: AC35, AC45: AC45,
  BLOCK87: BLOCK87, ALLOT75: ALLOT75, RESORT5: RESORT5, STAGED: STAGED, ROOMS: ROOMS, FLAT: FLAT, TERMS: TERMS, all: all, T_LOW: T_LOW, T_MID: T_MID, T_HIGH: T_HIGH, OWN_MID: OWN_MID, OWN_HIGH: OWN_HIGH, T_HIGH_IN: T_HIGH_IN, IN31: IN31, HANDLER: HANDLER, CIRCLE_C: CIRCLE_C, CIRCLE_G: CIRCLE_G, CIRCLE_L: CIRCLE_L, D: D };
