/* Bhuma model v4.0 CANDIDATE, revision E (15 Dec 2026): "a school without walls".
   Not the base case. v3.5 (planning/model-v35.js) stays the base until the founder adopts STRA-26.
   Revisions B and C answer the first independent review (planning/research/model-search/11-review-round-1.md):
   the week is sold before the year; every price is the pass mark of its 2027 test and sits inside the ranges found; staff rooms,
   dearer rooms for the Forest weeks and a small membership are in the base; the dean and the operating partner are paid part-time
   until Terms are signed; the founder is paid only from earnings. Revision C adds batch Terms: a reunion batch or an association
   buys a Term for 24 to 30 people (the count of sponsored Terms is unchanged; some of them are larger).
   Revision D answers the second review (15-review-round-2.md): the plan row carries a full-time commercial partner in India,
   selling at three more points of revenue, a Forest Year that only 8% of week alumni buy, from 2031, and no batch Terms
   (no batch has yet paid for a taught Term at a dry table). Revision C's lighter inputs are kept as a scenario.
   Revision E answers the third review (18-review-round-3.md): single rooms on open Terms are costed (the supplement is charged
   at cost, so it adds no profit); the yearly rise in dollar prices is a stated input (usdRise); the scenario table shows the
   founder's pay alone, with the capital still out beside it (profit while capital is out repays the founder's loan and is
   not income); and the runs that review asked for are in the list (the prices the model needs, who sells, the hidden inputs).

   The business sells one format, the TERM: a dated residential cohort that lives by one routine (a sit at dawn that is never
   charged for, a long walk, a seminar, the house table, an evening with a master), on one subject of the land, taught by a
   scholar and a trained resident leader. Lines:
     Forest Week      six nights for late-career Indians abroad, sold first to groups that already exist. Priced in dollars.
     Forest Year      what week alumni buy next: twelve months, two more weeks in the hills, a seminar each month, a circle of five.
     sponsored Terms  someone else pays for a group: an employer for its senior leavers and their partners, a peer forum,
                      a firm through a business school: three nights, midweek.
     batch Terms      a reunion batch of a Mumbai or Pune college, or an association: three nights, two tables.
     open Terms       the public: four nights, Sunday to Thursday. The showcase, not the engine.
   Plus online seminars and a small membership. No camp, no basecamp build, no Days, no retail Weekends, no First Rope,
   no made-to-order Journeys. Rooms are bought from partner houses. A leased house is a scenario, never the base.

   Money: ₹ lakh unless stated. Inputs at 2028 prices; prices rise 6% a year and wages 7% a year (as v3.5).
   Dollar prices also rise 6% a year in rupee terms at a fixed ₹88: read it as 3% a year in dollars and a rupee that
   weakens 3% a year. By 2032 a fellow alone pays about US$4,470 for the week at today's rate. usdRise: 0.03 is a scenario.
   ALL PRICES ARE NET OF GST. A fellow from abroad pays 18% on top (US$3,000 net is about US$3,540 paid).
   EVERY volume and price below is a GUESS until the 2027 tests (decision log §22). Anchors are in
   planning/research/model-search/ (lane numbers in brackets). Room costs are before GST: the model assumes the 18% route
   with input credit; under the 5% tour-package route the GST on rooms becomes a cost (a question for the accountant).

   Run: node planning/model-v40.js          (summary and scenarios)
        node planning/model-v40.js --md     (markdown tables)                                                            */

var LAKH = 1e5, START = 2028, N = 5;

var BASE = {
  vol: 1,                 // multiplier on every volume
  lift: [1, 1, 1, 1, 1],  // multiplier on every Term price, by year (scenarios only: a name that has earned a premium, or prices that had to be cut)
  usdRise: 0.06,          // yearly rise of dollar prices in rupee terms (fx is held at 88): 3% in dollars and a rupee that weakens 3% a year
  lag: 0,                 // years the ramp runs late (1 = each year sells the previous year's plan; 2028 sells half of its plan)
  pre: 27,                // 2027 spend: company, counsel and scouting as v3.5 (17), plus the proof phase (10): the prospectus,
                          //   two Terms written, the dean's first retainer, selling trips. The 2027 tests themselves cost almost nothing.

  /* --- the Forest Week: six nights, sold abroad, to groups that already exist first --- */
  fwN:      [1, 3, 5, 7, 9],            // weeks a year (2028: the founding week in January, run only if 12 deposits are paid by 30 September 2027)
  fwSize:   [12, 16, 18, 20, 20],       // people a week: fellows and their partners, both full participants. 2028 is the pass mark itself.
                                        //   From 20, two tables of ten.
  fwNights: 6,                          // a four-night week is a scenario
  fwUsd: 3000, fx: 88,                  // a fellow in a room alone, net; about US$3,540 paid, US$590 a night. Anchors: the physicians' association
                                        //   sells four nights in India at US$2,549 in a room alone, US$637 a night, to hundreds at a time [lane 12, V];
                                        //   a Vedanta academy in these hills sells five nights at US$2,550 in a room alone [lane 13, V]; a midlife
                                        //   school in the US sells nine months with three retreats at US$20,000, about US$1,450 a retreat night
                                        //   [lane 12, V]. On the total ticket the plan asks 39% more than either body for one person and about
                                        //   70% more for a couple, for more nights. The third review: the model needs about US$4,250 paid.
  fwCouple: 0.4, fwPartner: 0.7,        // 40% of the people come as couples and share a room; the partner pays 70% (about US$2,480 paid)
  channel: 0.10, channelShare: 0.5,     // alumni bodies and associations take 10% on the half of the seats they bring
  /* --- the Forest Year: the alumni's next step --- */
  fyN:      [0, 0, 0, 1, 1],            // from 2031: about 8% of the people who have done a week by then [review 2]
  fySize:   [0, 0, 0, 12, 14],
  fyUsd: 7500,                          // net; about US$8,850 paid, for twelve months with two weeks. The precedent above charges US$20,000.
  /* --- sponsored Terms: a buyer who pays for a group: an employer for its senior leavers and their partners (the transition Term),
         a peer forum, a firm through a business school; three nights, midweek, twin share --- */
  spN:      [3, 6, 10, 15, 18],
  spSize:   [14, 14, 15, 15, 16],       // places charged (a minimum of 14)
  spPrice: 85000,                       // a head, net to us: about ₹28,000 a night all in. Senior Indians pay ₹40,000-45,000 a day for five-day
                                        //   residential programmes at IIM Ahmedabad and ISB, and paid ₹1.25 lakh for two nights at a management
                                        //   association's retreat in a Taj resort [lane 13, V/S]; a Vedanta academy in these hills charges ₹22,000 a
                                        //   night [lane 13, V]. Those prices carry an institution's name. A reunion batch buys a party package at
                                        //   ₹7,350 a head a night [lane 13, V]. No discount for the prototypes: the test passes only at this price.
  /* --- batch Terms: a reunion batch or an association; three nights, twin share, two tables; the same price a head --- */
  btN:      [0, 0, 0, 0, 0],            // out of the plan until one batch has paid; revision C had 0, 2, 4, 5, 6
  btSize: 28,                           // classmates and partners; those who live abroad pay the same price in dollars
  btGift: 0.05,                         // of the fee, given to the batch's own gift to its college (or kept by the association)
  /* --- open Terms: the public; four nights, Sunday to Thursday, twin share --- */
  opN:      [1, 3, 4, 6, 6],
  opLoad:   [10, 10, 11, 12, 12],       // paying guests (14 places)
  opPrice: 110000,                      // ₹27,500 a night; a seat sold to a stranger with no institution paying: kept under ₹30,000 a night [lane 4]
  opSingle: 8000,                       // average single-room supplement a seat: charged at cost, so the same sum is in the cost line [review 3]
  /* --- online seminars (six evenings with one scholar) and a small membership (the recorded Terms) --- */
  semN:     [3, 4, 6, 6, 6], semSeats: 40, semPrice: 6000, semShare: 0.5,       // half to the scholar
  members:  [0, 40, 100, 170, 250], memberFee: 9000, memberCost: 0.30,          // Indians rarely pay for content: kept small [review 1]

  /* --- direct costs (₹, 2028 prices) --- */
  roomTwin: 7500,                       // partner house, midweek, a guest-night, twin share, all meals
  roomSingle: 11500,                    // the same, a room each (the single supplement is charged at cost)
  roomWeek: 13500, roomWeekDouble: 17000,   // Forest weeks: a room-night for one, and for two; six nights with a weekend inside, in the shoulder
                                        //   of the season (mid-November to mid-December, mid-January to February), never the estates' peak fortnight
  facRoom: 6000,                        // a faculty or staff room-night
  spFaculty: 210000,                    // sponsored Term: a lead scholar-moderator at ₹50,000 a day for three and a half days, an evening with a master
  opFaculty: 210000,                    // open Term: lead scholar five days (₹30,000 a day), a master two days [lane 8: day fees 6,000 to 40,000]
  fwFaculty: 400000, fwSecondTable: 60000,  // a Forest week: two scholars, two masters, a moderator's sessions; more scholar days when there are two tables
  fyYear: 820000,                       // Forest Year, between its weeks: ten live seminars, facilitated circles, the platform
  fwTravel: 250000,                     // a Forest week: airport transfers, coach, entries
  fwKit: 16000,                         // a fellow: readers, the book, medical and evacuation cover
  leaderDay: 10000, hostDay: 5000, practiceDay: 8000,   // the bench, paid by the day: a resident leader (an early-career scholar trained to
                                        //   teach on foot), a host and a practice teacher on every Term; two leaders on a Forest week
  coach: 35000,                         // coach or cars from Mumbai and Pune, a Term
  perGuest: 3000,                       // reader and book, site fees, participant cover, sundries
  royalty: 0.02,                        // of open-Term and Forest revenue to the institution that reviews the curriculum and co-signs the record

  /* --- people (₹ lakh a year at 2028 wages; FTE by year). Nobody is hired ahead of signed revenue. --- */
  team: {
    dean:      { cost: 24, fte: [0.5, 0.75, 1, 1, 1] },    // dean of studies: a scholar of standing, with equity; the public voice.
                                                           //   A retainer until Terms are signed; teaching days are paid as faculty.
    opPartner: { cost: 30, fte: [0.4, 0.75, 1, 1, 1] },    // operating partner: director and responsible person (TEAM-03); with equity.
                                                           //   Paid by the Term until fifteen Term weeks are signed for the next twelve months.
    practice:  { cost: 20, fte: [0.25, 0.5, 0.5, 1, 1] },  // head teacher of the practice (TEAM-04): trains the bench's practice teachers
    fellows:   { cost: 12, fte: [0, 0.5, 0.5, 1, 1] },     // admissions and the fellows' care
    coord:     { cost: 8,  fte: [1, 1, 1.5, 2, 2.5] },     // programme coordinators
    seller:    { cost: 25, fte: [0.5, 1, 1, 1, 1] },       // commercial partner: sells full time in India from July 2028; with equity [review 2]
    accounts:  { cost: 15, fte: [0, 0, 0, 1, 1] },         // partnerships manager, once the volume is there
    editor:    { cost: 12, fte: [0.25, 0.5, 0.5, 1, 1] }   // editor and producer: the recordings, the list, the website
  },
  founderPay: [0, 30, 60, 90, 120],     // the target
  founderFlex: true,                    // true = the founder is paid only out of what the business earns that year, never from capital
  teamScale: 1,                         // multiplier on every role but the dean and the operating partner (a smaller team in a slow case)
  mktFixed: [6, 10, 12, 15, 18], mktOpen: 0.06,            // paid media only for open seats
  salesTravel: [10, 12, 12, 14, 14],    // selling trips, in India and abroad
  sellVar: 0.03,                        // of Term revenue: hosted visits, proposals, referral fees, the school's and the bodies' extras [review 2]
  admin: [15, 20, 24, 26, 28],          // office, accounts, legal, company insurance
  regTrain: [3, 3, 2, 2, 2],            // registration, first-aid training
  tech: [6, 8, 10, 10, 10],             // cloud and one part-time contractor; the founder builds the software
  overScale: 1,                         // multiplier on the fixed overheads above
  feesInr: 0.02, feesUsd: 0.035, seva: 0.01,
  capex: [8, 5, 5, 5, 5],               // library, recording kit, field equipment, the book
  tax: 0.2517, buffer: 25,

  /* --- scenarios only --- */
  inN: [0, 0, 0, 0, 0], inSize: 16, inPrice: 350000,       // an India edition of the Forest Year at a rupee price
  uN: [0, 0, 0, 0, 0], uSize: 20, uUsd: 5000,              // weeks bought whole by a university's late-career programme or a forum from abroad
  house: false, houseYear: 2,           // a leased house from October 2030 (index 2, a quarter-year)
  houseRefit: 100, houseRent: 0.20,     // refit ₹ lakh; rent as a share of the room value sold through the house (no minimum guarantee)
  houseStaff: 45, houseVar: 2500,       // staff and upkeep a year; variable cost a guest-night
  houseShare: 0.6,                      // share of all Term nights held in the house

  /* --- ownership (for the founder's income only) --- */
  founderShare: 0.60                    // dean 10%, operating partner 10%, commercial partner 10%, faculty and team pool 10%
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
  var years = [], cum = -o.pre, minCum = -o.pre, cumEbt = -o.pre, taxPaid = 0, capexStock = [], founderCum = -o.pre;
  var cumB = -o.pre, cumEbtB = -o.pre, taxPaidB = 0, netB = 0;      // the same cash track if the founder took no pay at all
  for (var i = 0; i < N; i++){
    var pi = Math.pow(1.06, i), pu = Math.pow(1 + o.usdRise, i), wi = Math.pow(1.07, i), lf = o.lift[i], L = {}, C = {};
    var hs = o.house && i >= o.houseYear ? o.houseShare * (i === o.houseYear ? 0.25 : 1) : 0;      // share of nights in the leased house
    function room(rate){ return (1 - hs) * rate + hs * o.houseVar; }
    function bench(days, leaders){ return (o.leaderDay * (leaders || 1) + o.hostDay + o.practiceDay) * days; }
    // one six-night week for fellows: faculty, their rooms (2) and the staff's (4), travel, the bench
    var wn = o.fwNights, weekFixed = o.fwFaculty * (wn + 1) / 7 + 6 * wn * o.facRoom * (1 - hs) + o.fwTravel + bench(wn + 1, 2);
    var yearWeek = o.fwFaculty + 6 * 6 * o.facRoom * (1 - hs) + o.fwTravel + bench(7, 2);          // the Forest Year's weeks stay six nights

    // Forest Weeks, and weeks bought whole from abroad (scenario)
    var fwW = v(o.fwN, i), fwF = fwW * at(o.fwSize, i), uW = v(o.uN, i), uF = uW * o.uSize;
    var fwAvg = o.fwUsd * (1 - o.fwCouple / 2 * (1 - o.fwPartner));                         // average price a person: half of each couple pays the partner price
    var fwRoom = (1 - o.fwCouple) * room(o.roomWeek) + o.fwCouple * room(o.roomWeekDouble) / 2;   // average room cost a person a night
    var tables = at(o.fwSize, i) > 18 ? o.fwSecondTable : 0;
    L.week = (fwF * fwAvg + uF * o.uUsd) * o.fx * pu * lf / LAKH;
    C.week = (fwF * (wn * fwRoom + o.fwKit) + uF * (6 * room(o.roomWeek) + o.fwKit) + fwW * (weekFixed + tables) + uW * (yearWeek + o.fwSecondTable)) * pi / LAKH
           + fwF * fwAvg * o.fx * pu * lf / LAKH * o.channel * o.channelShare + L.week * o.royalty;

    // the Forest Year (and an India edition, scenario): two more weeks a cohort, and the months between
    var fyC = v(o.fyN, i), fyF = fyC * at(o.fySize, i), inC = v(o.inN, i), inF = inC * o.inSize;
    L.year = (fyF * o.fyUsd * o.fx * pu + inF * o.inPrice * pi) * lf / LAKH;
    C.year = ((fyF + inF) * (12 * room(o.roomWeek) + o.fwKit) + (fyC + inC) * (2 * yearWeek + o.fyYear)) * pi / LAKH + L.year * o.royalty;

    // sponsored Terms: three nights, twin share
    var spT = v(o.spN, i), spG = spT * at(o.spSize, i);
    L.spon = spG * o.spPrice * pi * lf / LAKH;
    C.spon = (spG * (3 * room(o.roomTwin) + o.perGuest) + spT * (o.spFaculty + (1 + 3) * 3 * o.facRoom * (1 - hs) + o.coach + bench(4))) * pi / LAKH;

    // batch Terms: three nights, twin share, two tables: two lead scholars, two resident leaders, two coaches
    var btT = v(o.btN, i), btG = btT * o.btSize;
    L.batch = btG * o.spPrice * pi * lf / LAKH;
    C.batch = (btG * (3 * room(o.roomTwin) + o.perGuest) + btT * (2 * o.spFaculty + (2 + 4) * 3 * o.facRoom * (1 - hs) + 2 * o.coach + bench(4, 2))) * pi / LAKH + L.batch * o.btGift;

    // open Terms: four nights, twin share
    var opT = v(o.opN, i), opG = opT * at(o.opLoad, i);
    L.open = opG * (o.opPrice * lf + o.opSingle) * pi / LAKH;
    C.open = (opG * (4 * room(o.roomTwin) + o.perGuest + o.opSingle) + opT * (o.opFaculty + (2 + 3) * 4 * o.facRoom * (1 - hs) + o.coach + bench(5))) * pi / LAKH + L.open * o.royalty;

    // online seminars and membership
    L.online = (v(o.semN, i) * o.semSeats * o.semPrice + v(o.members, i) * o.memberFee) * pi / LAKH;
    C.online = (v(o.semN, i) * o.semSeats * o.semPrice * o.semShare + v(o.members, i) * o.memberFee * o.memberCost) * pi / LAKH;

    var rev = L.week + L.year + L.spon + L.batch + L.open + L.online, direct = C.week + C.year + C.spon + C.batch + C.open + C.online, gp = rev - direct;
    var nights = fwF * wn + uF * 6 + (fyF + inF) * 12 + (spG + btG) * 3 + opG * 4;

    // the leased house
    var houseCost = 0, houseCapex = 0;
    if (hs > 0){
      houseCost = nights * hs * o.roomSingle * o.houseRent * pi / LAKH + o.houseStaff * wi * (i === o.houseYear ? 0.25 : 1);
      if (i === o.houseYear) houseCapex = o.houseRefit;
    }

    // people and overheads
    var team = 0, k;
    for (k in o.team) team += o.team[k].cost * o.team[k].fte[i] * (/dean|opPartner|seller/.test(k) ? 1 : o.teamScale);
    team *= wi;
    var fpTarget = o.founderPay[i] * wi;
    var usd = (fwF * fwAvg + uF * o.uUsd + fyF * o.fyUsd) * o.fx * pu * lf / LAKH;
    var over = (o.mktFixed[i] + o.salesTravel[i] + o.admin[i] + o.regTrain[i] + o.tech[i]) * o.overScale
             + o.mktOpen * L.open + o.sellVar * (rev - L.online) + o.feesUsd * usd + o.feesInr * (rev - usd) + o.seva * rev;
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
    cumEbtB += before - dep; var taxB = Math.max(0, o.tax * cumEbtB) - taxPaidB; taxPaidB += taxB; netB = before - taxB - capex; cumB += netB;
    var capitalIn = Math.max(0, -net);                                          // if the founder funds every shortfall alone
    founderCum += fp - capitalIn;
    years.push({ year: START + i, lines: L, costs: C, rev: rev, gp: gp, gm: gp / rev, team: team, founderPay: fp, over: over, houseCost: houseCost,
      before: before, ebitda: ebitda, margin: ebitda / rev, tax: tax, capex: capex, net: net, cum: cum, pat: pat,
      terms: fwW + uW + (fyC + inC) * 2 + spT + btT + opT, guests: fwF + uF + fyF + inF + spG + btG + opG, guestNights: nights, perNight: (rev - L.online) / nights / pi * LAKH,   // at 2028 prices, with any lift
      capitalIn: capitalIn, founderCum: founderCum, cumB: cumB, dep: dep, out: Math.max(0, -cum),
      // what the business itself earns for the founder: pay only up to EBITDA before that pay, plus the founder's share of profit after tax
      earns: Math.max(0, Math.min(fpTarget, before)) + Math.max(0, pat) * o.founderShare });
  }
  var last = years[N - 1], pb = null;
  for (var y = 0; y < N; y++) if (years[y].cum >= 0){ pb = years[y].year; break; }
  if (pb === null) pb = last.net > 0 ? 2032 + Math.ceil(-last.cum / last.net) : 'never';
  if (typeof pb === 'number' && pb > 2040) pb = 'after 2040';
  var pbB = null;                                                   // the year the business has earned back its capital before any founder pay
  for (y = 0; y < N; y++) if (years[y].cumB >= 0){ pbB = years[y].year; break; }
  if (pbB === null) pbB = netB > 0 ? 2032 + Math.ceil(-cumB / netB) : 'never';
  if (typeof pbB === 'number' && pbB > 2040) pbB = 'after 2040';
  return { years: years, invest: Math.max(0, o.buffer - minCum), low: minCum, payback: pb, paybackBefore: pbB, opt: o, stage: [-o.pre, years[0].cum, years[1].cum],
    // a 2032 sale at five times EBITDA (the venture review's multiple), with a hired chief executive at ₹75 lakh (2028 wages) in the founder's place
    exit5x: Math.max(0, last.before - 75 * Math.pow(1.07, N - 1)) * 5,
    // the founder as an owner who does not work in the business: 70% of 2032 profit after tax, with the same hired chief executive
    ownerOnly: Math.max(0, last.before - 75 * Math.pow(1.07, N - 1) - last.dep) * (1 - o.tax) * o.founderShare };
}

var Z = [0, 0, 0, 0, 0];
// the floor: the week sells only at US$3,000 paid, growth is slow, the team stays small
var FLOOR = { fwUsd: 2540, fwN: [1, 2, 3, 4, 5], fwSize: [12, 14, 14, 16, 16], fyN: [0, 0, 0, 0, 1], fySize: [0, 0, 0, 0, 12],
  spN: [3, 5, 9, 12, 16], spSize: [14, 14, 14, 14, 14], opN: [1, 2, 3, 4, 4], opLoad: [10, 10, 10, 10, 10], teamScale: 0.6, overScale: 0.8 };
// revision C's lighter inputs, kept for the record: batch Terms, a Forest Year from 2030, no paid seller, lighter selling cost
var KINDER = { btN: [0, 2, 4, 5, 6], fyN: [0, 0, 1, 1, 2], fySize: [0, 0, 14, 16, 16], sellVar: 0, founderShare: 0.70,
  team: ext(BASE.team, { seller: { cost: 25, fte: Z }, accounts: { cost: 15, fte: [0, 0, 0.5, 1, 1] } }) };
// India only: no fellows from abroad; the dean on a half retainer and a small team
var INDIA = { fwN: Z, fyN: Z, teamScale: 0.5, overScale: 0.7,
  team: ext(BASE.team, { dean: { cost: 24, fte: [0.5, 0.5, 0.5, 0.5, 0.5] }, fellows: { cost: 12, fte: Z } }) };
var DEAR = { roomTwin: 9375, roomSingle: 14375, roomWeek: 16875, roomWeekDouble: 21250, facRoom: 7500 };
// the prices the third review says the model needs: about a fifth above the pass marks of revision D (US$4,250 paid is US$3,602 net)
var TESTP = { fwUsd: 3602, spPrice: 100000 };
// the founder does the selling: no commercial partner and no partnerships manager
var SELLS = { team: ext(BASE.team, { seller: { cost: 25, fte: Z }, accounts: { cost: 15, fte: Z } }) };
var SCENARIOS = [
  ['Plan (v4.0 candidate, revision E)', {}],
  ['Floor: the week at US$3,000 paid, slow growth, a smaller team', FLOOR],
  ['The kinder case (revision C): batch Terms, a Forest Year from 2030, no paid seller, lighter selling cost', KINDER],
  ['Volumes at 85%', { vol: 0.85 }],
  ['Volumes at 70%, a smaller team', { vol: 0.7, teamScale: 0.75 }],
  ['Ramp one year late', { lag: 1 }],
  ['Every Term price 10% lower', { lift: [0.9, 0.9, 0.9, 0.9, 0.9] }],
  ['Forest Week at US$3,000 paid (US$2,540 net)', { fwUsd: 2540 }],
  ['The week passes, private Terms fail: no sponsored Terms, a smaller team', { spN: Z, teamScale: 0.75 }],
  ['Private Terms pass, the week fails: India only, a small team', INDIA],
  ['No Forest Year', { fyN: Z }],
  ['Sponsored Terms at ₹60,000 a head', { spPrice: 60000 }],
  ['Rooms 25% dearer', DEAR],
  ['Faculty and bench 50% dearer', { spFaculty: 315000, opFaculty: 315000, fwFaculty: 600000, fwSecondTable: 90000, fyYear: 1230000, leaderDay: 15000, hostDay: 7500, practiceDay: 12000 }],
  ['Floor, and rooms 25% dearer', ext(FLOOR, DEAR)],
  ['A four-night week at US$2,500 paid (US$2,119 net)', { fwNights: 4, fwUsd: 2119, roomWeek: 11500, roomWeekDouble: 15000 }],
  ['Lever: Forest Week at US$4,000 paid (US$3,400 net)', { fwUsd: 3400 }],
  ['Lever: a name that has earned it: every Term price 15% higher from 2031', { lift: [1, 1, 1, 1.15, 1.15] }],
  ['Lever: sponsored Terms of 18 from 2030', { spSize: [14, 14, 18, 18, 18] }],
  ['Lever: a leased house from October 2030', { house: true }],
  ['Lever: batch Terms as in revision C (2, 4, 5, 6 a year from 2029)', { btN: [0, 2, 4, 5, 6] }],
  ['Lever: four weeks a year bought whole from abroad by 2032 (20 at US$5,000)', { uN: [0, 0, 1, 2, 4] }],
  ['Three levers together: the name, the house, Terms of 18', { lift: [1, 1, 1, 1.15, 1.15], house: true, spSize: [14, 14, 18, 18, 18] }],
  // the third review's runs
  ['Dollar prices rise 3% a year and the rupee holds at 88', { usdRise: 0.03 }],
  ['The commercial partner costs ₹45 lakh a year, not ₹25 lakh', { team: ext(BASE.team, { seller: { cost: 45, fte: [0.5, 1, 1, 1, 1] } }) }],
  ['Every fellow comes through a body, at 10%', { channelShare: 1 }],
  ['Forest Weeks never grow past 16 people', { fwSize: [12, 16, 16, 16, 16] }],
  ['Every price 10% above the marks', { lift: [1.1, 1.1, 1.1, 1.1, 1.1] }],
  ['Every price 20% above the marks, volumes at 85%', { lift: [1.2, 1.2, 1.2, 1.2, 1.2], vol: 0.85 }],
  ['Every price 30% above the marks, volumes at 70%', { lift: [1.3, 1.3, 1.3, 1.3, 1.3], vol: 0.7 }],
  ['The prices to test: the week at US$4,250 paid, private Terms at ₹1,00,000 a head', TESTP],
  ['The prices to test, volumes at 85%', ext(TESTP, { vol: 0.85 })],
  ['The prices to test, volumes at 85%, rooms 25% dearer', ext(ext(TESTP, DEAR), { vol: 0.85 })],
  ['The founder sells: no commercial partner, no partnerships manager', SELLS],
  ['The founder sells, volumes at 85%', ext(SELLS, { vol: 0.85 })],
  ['The founder sells, the prices to test, volumes at 85%', ext(ext(SELLS, TESTP), { vol: 0.85 })]
];

module.exports = runModel; module.exports.runModel = runModel; module.exports.BASE = BASE; module.exports.SCENARIOS = SCENARIOS; module.exports.FLOOR = FLOOR; module.exports.KINDER = KINDER; module.exports.TESTP = TESTP; module.exports.SELLS = SELLS; module.exports.DEAR = DEAR; module.exports.ext = ext;

if (require.main === module){
  var MD = process.argv.indexOf('--md') >= 0, R = Math.round;
  var n0 = function(x){ var q = R(x); return (q < 0 ? '−' : '') + Math.abs(q).toLocaleString('en-IN'); };
  var n1 = function(x){ return (x < 0 ? '−' : '') + Math.abs(x).toFixed(1); };
  var pct = function(x){ return n0(x * 100) + '%'; };
  var row = function(a){ return MD ? '| ' + a.join(' | ') + ' |' : a.join('  ·  '); };
  var table = function(out, head){ out.push(row(head)); if (MD) out.push(row(head.map(function(){ return '---'; }))); };
  var out = [];
  function block(title, m){
    var Y = m.years;
    out.push('## ' + title); out.push('');
    table(out, ['₹ lakh'].concat(Y.map(function(y){ return y.year; })));
    function line(name, fn, f){ out.push(row([name].concat(Y.map(function(y){ return (f || n0)(fn(y)); })))); }
    line('Forest Weeks', function(y){ return y.lines.week; });
    line('Forest Year', function(y){ return y.lines.year; });
    line('Sponsored Terms', function(y){ return y.lines.spon; });
    line('Batch Terms', function(y){ return y.lines.batch; });
    line('Open Terms', function(y){ return y.lines.open; });
    line('Online seminars and membership', function(y){ return y.lines.online; });
    line('Revenue', function(y){ return y.rev; });
    line('Gross profit', function(y){ return y.gp; });
    line('Gross margin', function(y){ return y.gm; }, pct);
    line('People (without the founder)', function(y){ return y.team; });
    line('Other overheads', function(y){ return y.over; });
    line('EBITDA before founder pay', function(y){ return y.before; });
    line('Founder pay (from earnings only)', function(y){ return y.founderPay; });
    line('EBITDA after founder pay', function(y){ return y.ebitda; });
    line('Net cash', function(y){ return y.net; });
    line('Cumulative cash (2027: −' + m.opt.pre + ')', function(y){ return y.cum; });
    line('Capital still out at the year end', function(y){ return y.out; });
    line('Founder cash: capital put in that year', function(y){ return y.capitalIn; });
    line('Founder cash: pay less capital, cumulative (2027: −' + m.opt.pre + ')', function(y){ return y.founderCum; });
    line('Term weeks run', function(y){ return y.terms; });
    line('Guests and fellows', function(y){ return y.guests; });
    line('Guest-nights', function(y){ return y.guestNights; });
    line('Revenue a guest-night, ₹ at 2028 prices', function(y){ return y.perNight; });
    out.push('');
    out.push('Investment (lowest cash point plus ₹' + m.opt.buffer + ' lakh buffer): ₹' + n0(m.invest) + ' lakh. Payback after the founder is paid: ' + m.payback + '. Capital earned back before any founder pay: ' + m.paybackBefore + '.');
    out.push('Sale value in 2032 at 5× EBITDA, with a hired chief executive in the founder\'s place: ₹' + n0(m.exit5x) + ' lakh (the founder\'s ' + pct(m.opt.founderShare) + ': ₹' + n0(m.exit5x * m.opt.founderShare) + ' lakh).');
    out.push('As an owner who does not work in the business (the same hired chief executive): the founder\'s ' + pct(m.opt.founderShare) + ' of 2032 profit after tax is ₹' + n0(m.ownerOnly) + ' lakh a year.');
    out.push('Cash at risk by stage (cumulative, ₹ lakh): end 2027 ' + n0(m.stage[0]) + '; end 2028 ' + n0(m.stage[1]) + '; end 2029 ' + n0(m.stage[2]) + '.');
    out.push('');
  }
  var m = runModel();
  block('Model v4.0 candidate, revision E: the plan', m);
  block('The floor: the week at US$3,000 paid, slow growth, a smaller team', runModel(FLOOR));

  out.push('### One unit at 2028 prices (₹ lakh)'); out.push('');
  table(out, ['Unit', 'Guests', 'Revenue', 'Direct cost', 'Gross profit', 'Gross margin']);
  (function(){ var o = m.opt, g, r, c, b = function(days, l){ return (o.leaderDay * (l || 1) + o.hostDay + o.practiceDay) * days; };
    var wf = o.fwFaculty + 36 * o.facRoom + o.fwTravel + b(7, 2);       // six nights
    var avg = o.fwUsd * (1 - o.fwCouple / 2 * (1 - o.fwPartner)), rm = (1 - o.fwCouple) * o.roomWeek + o.fwCouple * o.roomWeekDouble / 2;
    [12, 16, 20].forEach(function(g){ r = g * avg * o.fx; c = g * (6 * rm + o.fwKit) + wf + (g > 18 ? o.fwSecondTable : 0) + r * (o.channel * o.channelShare + o.royalty);
      out.push(row(['Forest Week (6 nights; fellows and partners)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)])); });
    g = 16; r = g * o.fyUsd * o.fx; c = g * (12 * o.roomWeek + o.fwKit) + 2 * wf + o.fyYear + r * o.royalty;
    out.push(row(['Forest Year cohort (12 months, two weeks)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)]));
    g = 14; r = g * o.spPrice; c = g * (3 * o.roomTwin + o.perGuest) + o.spFaculty + 12 * o.facRoom + o.coach + b(4);
    out.push(row(['Sponsored Term (3 nights)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)]));
    [24, 28].forEach(function(g){ r = g * o.spPrice; c = g * (3 * o.roomTwin + o.perGuest) + 2 * o.spFaculty + 18 * o.facRoom + 2 * o.coach + b(4, 2) + r * o.btGift;
      out.push(row(['Batch Term (3 nights, two tables)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)])); });
    [10, 12].forEach(function(g){ r = g * (o.opPrice + o.opSingle); c = g * (4 * o.roomTwin + o.perGuest + o.opSingle) + o.opFaculty + 20 * o.facRoom + o.coach + b(5) + r * o.royalty;
      out.push(row(['Open Term (4 nights)', g, n1(r / LAKH), n1(c / LAKH), n1((r - c) / LAKH), pct(1 - c / r)])); });
  })();
  out.push('');

  out.push('### Scenarios'); out.push('');
  table(out, ['Scenario', 'Investment', 'Revenue 2032', 'EBITDA before founder pay 2030', '2031', '2032', 'Founder pay 2030', '2031', '2032', 'Capital still out, end 2032', 'Capital earned back before founder pay', 'Payback after founder pay']);
  SCENARIOS.forEach(function(s){ var r = runModel(s[1]), a = r.years;
    out.push(row([s[0], n0(r.invest), n0(a[4].rev), n0(a[2].before), n0(a[3].before), n0(a[4].before), n0(a[2].founderPay), n0(a[3].founderPay), n0(a[4].founderPay), n0(a[4].out), String(r.paybackBefore), String(r.payback)])); });
  out.push('');
  out.push('"Founder pay" is pay alone: the target (₹' + m.opt.founderPay.join(', ') + ' lakh at 2028 wages) or what the business earns before that pay, whichever is less. Profit beyond it first repays the capital, so it is not counted as income while capital is out. Investment is the money needed to run the business, not to pay the founder.');
  out.push('');
  out.push('Dollar prices in 2032 at ₹' + m.opt.fx + ' (they rise ' + pct(m.opt.usdRise) + ' a year in rupee terms): a fellow alone pays US$' + n0(m.opt.fwUsd * 1.18 * Math.pow(1 + m.opt.usdRise, 4)) + ' for the week and US$' + n0(m.opt.fyUsd * 1.18 * Math.pow(1 + m.opt.usdRise, 4)) + ' for the Year.');
  out.push('');

  // breakeven volume multiplier (bisection on vol)
  function be(i, key){ var lo = 0.05, hi = 3; for (var t = 0; t < 40; t++){ var mid = (lo + hi) / 2; if (runModel({ vol: mid })[key === 'full' ? 'years' : 'years'][i].before - (key === 'full' ? BASE.founderPay[i] * Math.pow(1.07, i) : 0) > 0) hi = mid; else lo = mid; } return hi; }
  out.push('Breakeven before founder pay: ' + pct(be(2, 'before')) + ' of planned volume in 2030, ' + pct(be(4, 'before')) + ' in 2032. With the founder\'s full target pay: ' + pct(be(2, 'full')) + ' in 2030, ' + pct(be(4, 'full')) + ' in 2032.');
  console.log(out.join('\n'));
}
