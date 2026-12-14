/* Anapana model v3.4 (14 Dec 2026): v3.3 plus the climbing decision and the WFR source check
   (planning/research/sahyadri-revaluation.md sections 5.3-5.4 and 6.2; decision log 17.7).
   Built from planning/model-v33.js, which stays untouched. Amounts in ₹ lakh unless stated.
   Per-guest inputs are in ₹ at 2028 prices and rise 6% a year like prices.
   runModel({ai:1})  reproduces v3.2 exactly.
   runModel(V33)     reproduces v3.3 exactly (every v3.4 input defaults to v3.3 behaviour; checked against model-v33.js on each run).
   runModel(V34)     is the v3.4 base case: V33 + climbing scaled down to First Rope (partner school) + WFR at ₹26,100 a seat.
   Run: node planning/model-v34.js          (console summary)
        node planning/model-v34.js --md     (the tables of planning/model-v34-outputs.md)

   v3.3's note still applies: most research inputs are leads or guesses, marked as such. */

var LAKH = 1e5;

/* ---------- Inputs. Each is a named option; pass any of them to runModel() to build a scenario. ---------- */
var DEFAULTS = {
  // v3.2 switches (unchanged meaning)
  ai: 0, vm: 1, pm: 1, pre: 17, basecamp: true,
  bcDelay: 0,              // years the basecamp opens after Oct 2030 (1 = Oct 2031). Shifts its capex, running cost and every uplift.

  // (a) Weekend direct cost, built bottom-up, per guest (₹, 2028 prices)
  lodge: 6000,             // LODGE COST PER GUEST-NIGHT: room + all meals + GST, twin share. 6,000 is what v3.2's 37% margin implies.
                           //   Research: luxury rack rates ₹9,000-11,500 per guest-night with tax; group rates perhaps 30-40% below rack (lead, not quoted).
  wkNights: 2,
  wkOther: 6900,           // other direct cost per Weekend guest: transport 3,000 (luxury 17-seater, 3 days, about 12 guests),
                           //   activities 1,500 (paddle or bike, local guide), freelance yoga and practice teachers 1,000,
                           //   staff board at the lodge 800, kit and sundries 600. All estimates. 6,900 + 2 x 6,000 = 18,900 = v3.2 (63% of ₹30,000).
  wkPrice: 30000,          // partner-lodge Weekend price (2028). Every year moves by (wkPrice - 30,000), the basecamp step of +5,000 included.
  wkElast: 0.5,            // price elasticity of Weekend volume (guess; luxury buyers, short format). Only acts when wkPrice changes.
  wkPartnerShare: 0.6,     // share of Weekends still at partner lodges once the basecamp is fully open (guess)
  wkPilotPrice: 30000,     // 2028 monsoon pilot Weekends stay at ₹30,000 (dossier: keep pilot prices; test the higher price at launch)

  // (b) Mobile luxury tented camp (6 guest tents, 12 guests) for the routes with no luxury lodges:
  //     Rajgad/Torna, Harishchandragad, Bhandardara/Igatpuri. Runs October-May only (those routes close in the monsoon).
  camp: false,
  campStart: 1,            // year index: 1 = 2029. First season opens October 2029.
  campFirstFrac: 0.35,     // share of a full camp season in the first year (October-December of an October-May season)
  campCapex: 70,           // ₹ lakh, range 45-95 (see CAMP_CAPEX below). 4-year depreciation.
  campFixed: 39,           // ₹ lakh a year at 2028 costs, range 27-52 (see CAMP_OPEX below). Rises 7% a year (wages).
  campSetup: 4,            // ₹ lakh one-off in the first year: crew hiring and training, trial nights, site agreements
  campVar: 2250,           // ₹ per guest-night: food 1,500 + landowner and village fee 750
  campWeakShare: 0.25,     // share of dry-season Weekends on weak routes (Forts and Ghats; Harishchandragad/Bhandardara editions)
  campJourneyNights: 2,    // Journey nights at the camp (days 1-2, Bhandardara: the catalogue already says "lakeside camp")
  campJourneyStay: 5000,   // ₹ per guest-night of the best valley stay the camp replaces on Journeys (3-4 star, meals; Anandvan-type)
  campSrShare: 0.6,        // share of Short retreats held at the camp, midweek, until the basecamp opens (dry season only)
  campSrSaving: 12000,     // ₹ per Short-retreat guest: non-competing lodge 2 x 9,000 vs camp 2 x 2,250 + treatment tent 1,500
  campCapacity: 2400,      // guest-nights a full season: 12 guests x about 200 nights (October-May less moves)
  weakDiscount: 0,         // ₹ per guest off weak-route Weekends when no camp serves them ("best stay in the valley", priced honestly)

  // (c) Monsoon realism: pilots and later monsoon editions on private land, lodge estates and village paths only
  closure: 0,              // share of planned monsoon departures hit by prohibitory orders or Forest closures (research: 15-25%)
  refundShare: 0.5,        // of those, the share refunded (the rest moved to a fallback route or date)
  monsoonDemand: 1,        // demand for the repositioned monsoon product vs the "famous forts in the rain" plan (guess)
  sunkShare: 0.25,         // share of direct cost lost on a refunded departure (lodge deposits, transport minimums)
  moveCost: 0.05,          // extra cost of a moved departure, share of its price (fallback logistics)
  pilotWk: 40, pilotDay: 180,          // 2028 monsoon pilot guests in v3.2 (inside the 160 Weekend and 220 Day guests)
  monsoonShareWk: 0.20, monsoonShareDay: 0.35, // monsoon share of Weekend and Day guests from 2029 (guess)
  gateAGuests: 40,

  // (d) Pricing options
  retPrice: 75000,         // Retreat price once the basecamp opens (benchmark: luxury wellness ₹23,000-78,000 a night; ours ₹15,000)
  retElast: 0.5,           // price elasticity of Retreat volume (guess)
  intlShare: 0,            // share of Journey guests on an international edition, from 2029
  intlUsd: 4200,           // international edition price in US$ (dossier range 3,800-4,500, a judgement, not a benchmark)
  fx: 88,                  // ₹ per US$ (catalogue rate)
  intlExtraCost: 95000,    // ₹ extra direct cost per guest: single rooms 42,000, private transfers 24,500, named scholar 18,750, better stays 10,000
  intlExtraComm: 0.10,     // extra commission on the international edition (agents take 20-25%; v3.2 already books 12% on Journeys)
  corpVol: 1,              // Teams volume multiplier (0.5 = half of plan)

  // (e) New fixed costs the research surfaced: null, 'low', 'mid' or 'high'
  newCosts: null,
  wfrSeat: 7500,           // v3.4. WFR COURSE FEE PER SEAT (₹). v3.3 used ₹7,500 (a search summary). Hanifl Centre's page, read 14 Dec 2026,
                           //   says ₹26,100 incl. 5% GST for the 9-day WFR (before travel and stay). V34 uses 26,100.
                           //   Acts on the WFR seats inside the training line (WFR_SEATS below); WFA, recertification, wages and travel unchanged.

  // (f) v3.4. Climbing scaled down to one add-on, First Rope, run by a partner school (revaluation 5.1-5.4).
  //     v3.3 had no climbing line: climbing sat inside fte.ci, cap4, safety, addon.wk / addon.day and gmAdd. Defaults = v3.3 (full climbing ladder).
  ciFte: 1,                // chief climbing instructor, FTE from 2029 at ₹12 lakh (2028 stays 0). V34 0.25 = a ₹3 lakh allowance for a
                           //   head guide who owns safety and guide training. 0 = no allowance (climbing dropped).
  climbAssetCut: [0,0,0,0,0], // ₹ lakh taken off the 4-year launch assets (cap4) for owned climbing hardware and its refresh.
                           //   V34 [6,3,3,3,3]: cap4 78/27/27/27/27 -> 72/24/24/24/24 (AI case). The model never split the hardware out;
                           //   this is the revaluation's estimate (in v2 the launch-asset line rose about ₹14 lakh when climbing was added).
  climbSafety: 1,          // share kept of the "extra safety and insurance for climbing" line (safety 3/5/6/7/8). V34 0.5 (the school's
                           //   cover carries the rope work) -> 1.5/2.5/3/3.5/4. 0 = climbing dropped.
  climbShare: 0.25,        // ASSUMPTION: share of Weekend and Day add-on spend that was climbing (range 0.15-0.35). Acts only with climbKeep < 1.
  climbKeep: 1,            // share of that climbing spend kept. 1 = v3.3 (nothing dropped). V34 0.40: First Rope keeps 40% of it, so Weekend
                           //   and Day add-on spend per guest falls by climbShare x (1 - climbKeep) = 0.25 x 0.60 = 15%. 0 = climbing dropped.
                           //   Applies to the basecamp and asset-light add-on arrays alike (it works on the add-on revenue actually booked).
  climbKeepGm: null,       // gross margin on the kept First Rope share. null = the add-on margin gmAdd (50%, 60% at the basecamp), as in v3.3.
                           //   V34 0.35: school fee about ₹3,000 a guest at 4:1 plus snack and local transport on a ₹5,000 price (guess;
                           //   two written quotes due 31 Mar 2028; at ₹6,000 the margin is about 45%).
  climbWall: true,         // the low training wall in the basecamp build (₹12 lakh inside cap8's 340 in 2030; moves with bcDelay). Kept in V34;
                           //   decide at Gate B. false removes it (only matters when there is a basecamp).

  // (g) v3.4. Downside input
  sigVol: 1                // Journey volume multiplier (0.5 = half of plan), like corpVol for Teams. Revaluation 6.2.
};

/* Camp capex, ₹ lakh: [low, mid, high]. Estimates from general Indian tent and outfitting prices; no quotes yet. */
var CAMP_CAPEX = {
  guestTents:   [18, 22, 27],  // 6 canvas suites with deck panels, beds, linen, furniture, lighting (3-4.5 each)
  ensuites:     [5, 6, 7.5],   // attached toilet and shower tents, compost or chemical toilets, gas geysers
  commonTents:  [6, 8, 10],    // dining and practice tent with floor and furniture
  kitchen:      [3, 4, 5],
  staffTents:   [1.5, 2, 2.5],
  power:        [4, 5, 7],     // solar, batteries, a quiet backup generator
  water:        [1, 1.5, 2],
  vehicle:      [0, 10, 14],   // a light goods vehicle for the kit (0 = hire trucks per move)
  safetyComms:  [1.5, 2, 2.5], // first aid, fire, radios, satellite messenger
  contingency:  [4, 9.5, 15.5] // about 10% / 15% / 20%
};
/* Camp running cost, ₹ lakh a year at 2028 costs: [low, mid, high] */
var CAMP_OPEX = {
  crew:         [16, 22, 30],  // camp manager, chef, two kitchen hands, four housekeeping and porters, driver; seasonal with retainers
  moves:        [4, 6, 9],     // about 6 moves a season, truck running, labour
  maintenance:  [5, 8, 9],     // repairs, linen refresh, gas, diesel, water hauling, toiletries
  permits:      [1, 2, 3],     // gram panchayat and landowner agreements, temporary-camping registration, Forest where needed
  insurance:    [1, 1, 1]      // kit and property cover
};

/* (e) New fixed costs. Nominal ₹ lakh a year unless per guest. All GUESSES unless marked: no insurer, course or fee schedule was read. */
var NEW_COSTS = {
  // public liability, tour-operator liability, D&O, staff personal accident, property. No Indian adventure rate found (guess).
  insurance:   { low:[3,4,5,6,7], mid:[5,6,8,10,11], high:[9,11,14,17,19] },
  // participant cover per guest (₹, 2028): ASC360 domestic plan ₹380 for 5 days incl. GST (lead). Foreign guests bring their own.
  partMulti:   { low:210, mid:350, high:525 }, partDay: { low:90, mid:150, high:225 }, partTeam: { low:60, mid:100, high:150 },
  // WFR for lead guides, WFA for assistants and Fellows, recertification every 2 years. Hanifl WFR ₹7,500 (lead) + 9 days' wages + travel.
  training:    { low:[1.5,1.5,2,2,2.5], mid:[2.7,2.5,3,3.5,4], high:[4,4,5,5,6] },
  // Forest entry, approved-guide fees (Andharban-type), ASI or licensed-guide fees inside ASI forts if counsel requires them,
  // per fort or sanctuary guest-day (₹, 2028). Guess.
  siteFee:     { low:100, mid:200, high:400 },
  // registration and compliance: adventure registration fees (₹500 + ₹1,500 per activity: lead), ISO 21101 safety system
  // consultant 2028, BIS certification 2029, renewals and MoT recognition after. Mostly guess.
  registration:{ low:[1.5,2,1,1,1], mid:[3,3.5,1.5,1.5,1.5], high:[5,6,2.5,2.5,2.5] }
};

/* v3.4. WFR seats inside the training line, by year (2028-32). v3.3 recorded only the totals above, so this split is a
   RECONSTRUCTION (guess), made to fit them: lead guides are about half of guide FTE plus the head of operations, about one
   in four is replaced each year, and the Trail Fellows who sweep need WFR too (section 12). Mid: 4 seats before the 2028
   pilots, then 2-3 a year for new and replacement leads.
   At v3.3's basis a seat was about ₹45,000 all-in: course ₹7,500 + 9 days' wages about ₹25,000 + travel to Mussoorie about ₹12,500.
   So mid 2028 = 4 WFR seats about ₹1.8 lakh + WFA for 8-10 assistants and Fellows, recertifications and their wages about ₹0.9 lakh = ₹2.7 lakh.
   v3.4 changes only the course fee: each seat costs (wfrSeat - 7,500) more, i.e. 26,100 - 7,500 = ₹18,600 (x 3.48 on the fee).
   Mid: +4 x 18,600 = +₹0.74 lakh in 2028, then +₹0.37 / 0.56 / 0.56 / 0.56 lakh, so the line goes
   2.7 / 2.5 / 3.0 / 3.5 / 4.0 -> 3.44 / 2.87 / 3.56 / 4.06 / 4.56. Nominal, like the training line itself (fees fixed at the 2026 page).
   The founder's own WFR (2027) stays inside the pre-launch ₹2 lakh course budget: about ₹26,100 + travel, ₹0.4-0.6 lakh. */
var WFR_SEATS = { low:[3,1,2,2,2], mid:[4,2,3,3,3], high:[6,3,4,4,4] };

/* v3.3 base case: the recommended combination (decision log section 17). */
var V33 = {
  ai: 1,
  lodge: 8000, wkPrice: 36000,                      // (a) honest lodge cost; Weekend price that holds the margin
  camp: true, weakDiscount: 4000,                   // (b) camp from October 2029; without it weak routes would sell ₹4,000 lower
  closure: 0.20, refundShare: 0.5, monsoonDemand: 0.9, // (c) monsoon on private land, with closures
  newCosts: 'mid'                                   // (e)
  // (d) pricing options are tests, not in the base: Retreat ₹1,00,000, international edition, Teams at half.
};

/* v3.4 base case: V33 plus the climbing decision (First Rope through a partner school) and WFR at the source-checked fee. */
var V34 = (function(){ var o = {}, k; for (k in V33) o[k] = V33[k];
  o.ciFte = 0.25; o.climbAssetCut = [6,3,3,3,3]; o.climbSafety = 0.5;      // (f) instructor allowance, hardware, safety line
  o.climbShare = 0.25; o.climbKeep = 0.40; o.climbKeepGm = 0.35;          // (f) add-on spend: 15% lower on Weekends and Days
  o.wfrSeat = 26100;                                                      // (e) WFR fee, Hanifl Centre page
  return o; })();
/* Climbing dropped entirely (a test, not recommended): no instructor allowance, no climbing safety line, no climbing add-on. */
var NO_CLIMB = { ciFte:0, climbAssetCut:[6,3,3,3,3], climbSafety:0, climbKeep:0 };

function runModel(opt){
  var o = {}, k; for (k in DEFAULTS) o[k] = DEFAULTS[k]; opt = opt || {}; for (k in opt) o[k] = opt[k];
  var vm = o.vm, pm = o.pm, N = 5, START = 2028, PRE = o.pre;

  /* v3.2 arrays: basecamp case (B) and asset-light case (A) */
  var vol = { wk:[160,500,1000,1400,1700], sig:[16,70,140,200,250], corp:[240,1200,2400,3200,3800], ret:[0,0,40,250,380], sch:[0,0,800,1500,2000], day:[220,350,650,950,1250], sr:[0,60,200,350,450] };
  var price = { wk:[30000,30000,30000,35000,35000], sig:[246000,246000,246000,246000,246000], corp:[15000,15000,15000,15000,15000], ret:[75000,75000,75000,75000,75000], sch:[6000,6000,6000,6000,6000], day:[7500,7500,7500,7500,7500], sr:[45000,45000,50000,50000,50000] };
  var gm = { wk:[.37,.37,.38,.47,.49], sig:[.37,.37,.39,.39,.39], corp:[.36,.36,.37,.44,.46], ret:[0,0,.50,.55,.55], sch:[0,0,.30,.30,.30], day:[.40,.40,.42,.52,.55], sr:[.40,.40,.50,.52,.52] };
  var addon = { wk:[3000,3500,4000,5000,5000], sig:[5000,15000,15000,18000,18000], ret:[0,0,8000,10000,10000], day:[1300,1300,1500,1800,1800], sr:[0,4000,5000,6000,6000], corp:[0,800,800,1000,1000] };
  var gmAdd = [.50,.50,.50,.60,.60], bcOps = [0,0,40,85,92], cap8 = [0,80,340,45,70];
  var light = { 'vol.ret':[0,0,0,0,0], 'gm.wk':[.37,.37,.37,.37,.37], 'gm.corp':[.36,.36,.36,.36,.36], 'gm.day':[.40,.40,.40,.40,.40],
    'addon.wk':[3000,3500,4000,4000,4000], 'addon.day':[1300,1300,1500,1500,1500], 'gm.sr':[.40,.40,.40,.40,.40], 'price.sr':[45000,45000,45000,45000,45000],
    'vol.sr':[0,60,150,250,300], 'gmAdd':[.50,.50,.50,.50,.50], 'bcOps':[0,0,0,0,0], 'cap8':[0,0,0,45,0], 'price.wk':[30000,30000,30000,30000,30000],
    'gm.ret':[0,0,0,0,0], 'addon.ret':[0,0,0,0,0] };
  var bcW0 = [0,0,.25,1,1]; // how far the basecamp is open in each year after its opening (Oct 2030 = a quarter)
  var d = o.basecamp === false ? 99 : o.bcDelay;
  function adj(base, lt){ var r = []; for (var i = 0; i < N; i++){ var j = i - d; r.push(lt[i] + (j >= 0 ? base[j] - lt[j] : 0)); } return r; }
  var B = { vol:vol, gm:gm, addon:addon, price:price };
  Object.keys(light).forEach(function(key){
    var p = key.split('.');
    if (p.length === 1){ var a = adj(key === 'gmAdd' ? gmAdd : key === 'bcOps' ? bcOps : cap8, light[key]); if (key === 'gmAdd') gmAdd = a; else if (key === 'bcOps') bcOps = a; else cap8 = a; }
    else B[p[0]][p[1]] = adj(B[p[0]][p[1]], light[key]);
  });
  var bcW = []; for (var i0 = 0; i0 < N; i0++) bcW.push(i0 - d >= 0 ? bcW0[i0 - d] : 0);

  var fte = { ops:[.67,1,1,1,1], g:[1.4,4,6,8,9], s:[.67,2,3,4,4], m:[.67,1,1,1,1], f:[0,1,1,1,1], c:[0,0,1,1,1], ci:[0,o.ciFte,o.ciFte,o.ciFte,o.ciFte], pw:[0,.5,1,1,1], tech: o.ai ? [0,.5,1,1,1.5] : [0,1,1,1.5,2], cl:[0,.5,1,1,1] };
  var cost = { ops:30, g:7, s:8, m:12, f:10, c:12, ci:12, pw:12, tech:24, cl:10 };
  var cap4 = o.ai ? [78,27,27,27,27] : [128,44,34,34,34]; cap4 = cap4.slice();
  var mktFixed = o.ai ? [20,15,15,15,15] : [30,20,20,20,20], admin = [28,30,38,44,48], safety = [3,5,6,7,8], travel = 8, draw = [0,0,0,40,80], cloud = o.ai ? [7,9,11,13,15] : [4,6,8,10,12], SEVA = 0.01;
  var TAX = 0.2517, BUFFER = 75;
  var keys = ['wk','sig','corp','ret','sch','day','sr'];
  if (o.camp) cap4[o.campStart] += o.campCapex;
  // (f) climbing: hardware out of the launch assets, the climbing safety line scaled, the basecamp wall (moves with the basecamp)
  safety = safety.map(function(x){ return x * o.climbSafety; });
  for (var q = 0; q < N; q++) cap4[q] -= o.climbAssetCut[q];
  if (o.climbWall === false && 2 + d < N) cap8[2 + d] -= 12;

  var wkVolF = Math.pow(o.wkPrice / 30000, -o.wkElast), retVolF = Math.pow(o.retPrice / 75000, -o.retElast);
  var years = [], cum = -PRE, cumEbit = -PRE, taxPaid = 0, minCum = -PRE, lowYear = START - 1, gateA = null;
  for (var i = 0; i < N; i++){
    var pi = pm * Math.pow(1.06, i), wi = Math.pow(1.07, i);
    var units = {}, r = {}, rev = 0, gp = 0, P = {}, G = {};
    keys.forEach(function(k){ units[k] = vol[k][i] * vm; P[k] = price[k][i]; G[k] = gm[k][i]; });
    units.wk *= wkVolF; units.corp *= o.corpVol; units.ret *= retVolF; units.sig *= o.sigVol;

    // (a) Weekend: v3.2 direct cost + lodge delta on the partner-lodge share + other-cost delta, over the new price
    var sPartner = 1 - (1 - o.wkPartnerShare) * bcW[i];
    var wkCost = (1 - gm.wk[i]) * price.wk[i] + sPartner * o.wkNights * (o.lodge - 6000) + (o.wkOther - 6900);
    P.wk = price.wk[i] + (o.wkPrice - 30000); G.wk = 1 - wkCost / P.wk;
    // (d) Retreats: same cost per guest, new price
    if (o.retPrice !== 75000){ var retCost = (1 - gm.ret[i]) * 75000; P.ret = o.retPrice; G.ret = gm.ret[i] > 0 ? 1 - retCost / o.retPrice : 0; }

    // (c) Monsoon: demand haircut, then closures (refunded or moved)
    var mShare = { wk: i === 0 ? o.pilotWk / vol.wk[0] : o.monsoonShareWk, day: i === 0 ? o.pilotDay / vol.day[0] : o.monsoonShareDay };
    var wkNonMon = units.wk * (1 - mShare.wk), monExtra = 0, mon = {};
    ['wk','day'].forEach(function(k){
      var planned = units[k] * mShare[k], went = planned * o.monsoonDemand, refunded = went * o.closure * o.refundShare, moved = went * o.closure * (1 - o.refundShare);
      units[k] -= (planned - went) + refunded;
      monExtra += (refunded * P[k] * (1 - G[k]) * o.sunkShare + moved * P[k] * o.moveCost) * pi / LAKH;
      mon[k] = { planned:planned, paying:went - refunded, refunded:refunded, moved:moved };
    });
    if (i === 0) gateA = { planned: mon.wk.planned + mon.day.planned, paying: mon.wk.paying + mon.day.paying };

    keys.forEach(function(k){ r[k] = units[k] * P[k] * pi / LAKH; rev += r[k]; gp += r[k] * G[k]; });
    if (i === 0 && o.wkPrice > o.wkPilotPrice){ var pilotGap = mon.wk.paying * (o.wkPrice - o.wkPilotPrice) * pi / LAKH; r.wk -= pilotGap; rev -= pilotGap; gp -= pilotGap; }

    // (d) International Journey edition from 2029: a share of Journey guests at the US$ price with higher spec
    var intlRev = 0;
    if (o.intlShare > 0 && i >= 1){
      var s = o.intlShare, Pint = o.intlUsd * o.fx, Pind = P.sig, cInd = Pind * (1 - G.sig);
      rev -= r.sig; gp -= r.sig * G.sig;
      intlRev = units.sig * s * Pint * pi / LAKH;
      r.sig = units.sig * ((1 - s) * Pind + s * Pint) * pi / LAKH;
      rev += r.sig; gp += units.sig * ((1 - s) * Pind * G.sig + s * (Pint - cInd - o.intlExtraCost)) * pi / LAKH;
    }

    // (b) Camp, and the honest discount on weak-route Weekends it does not serve
    var cover = o.camp && i >= o.campStart ? (i === o.campStart ? o.campFirstFrac : 1) : 0;
    var weakAll = wkNonMon * o.campWeakShare, disc = weakAll * (1 - cover) * o.weakDiscount * pi / LAKH;
    rev -= disc; gp -= disc; r.wk -= disc;
    var campRow = { gn:0, occ:0, gp:0, opex:0, ebitda:0, capex:0 };
    if (cover > 0){
      var weakG = weakAll * cover, jGN = units.sig * o.campJourneyNights * cover, srG = bcW[i] < 1 ? units.sr * o.campSrShare * cover : 0;
      var gn = weakG * 2 + jGN + srG * 2, sc = Math.min(1, o.campCapacity * cover / Math.max(gn, 1e-9));
      var saving = (weakG * 2 * (o.lodge - o.campVar) + jGN * (o.campJourneyStay - o.campVar) + srG * o.campSrSaving) * sc * pi / LAKH;
      gp += saving;
      campRow.gn = gn * sc; campRow.occ = gn * sc / o.campCapacity;
      campRow.gp = saving + weakG * o.weakDiscount * pi / LAKH;  // incl. the discount it avoids
      campRow.opex = o.campFixed * wi * cover + (i === o.campStart ? o.campSetup : 0);
      campRow.ebitda = campRow.gp - campRow.opex; campRow.capex = i === o.campStart ? o.campCapex : 0;
    }

    var add = 0; ['wk','sig','ret','day','sr','corp'].forEach(function(k){ add += units[k] * addon[k][i] * pi / LAKH; });
    // (f) climbing: the share of Weekend and Day add-on spend that was climbing; First Rope keeps climbKeep of it at climbKeepGm
    var climbSpend = (units.wk * addon.wk[i] + units.day * addon.day[i]) * pi / LAKH * o.climbShare;
    var climbLost = climbSpend * (1 - o.climbKeep), climbKept = climbSpend * o.climbKeep;
    add -= climbLost;
    r.add = add; rev += add; gp += add * gmAdd[i];
    if (o.climbKeepGm != null) gp += climbKept * (o.climbKeepGm - gmAdd[i]);

    var team = 0; Object.keys(fte).forEach(function(k){ team += fte[k][i] * cost[k]; }); team *= wi;
    var mkt = mktFixed[i] + 0.08 * rev, comm = 0.12 * r.sig + o.intlExtraComm * intlRev, fees = 0.03 * rev, seva = SEVA * rev;

    // (e) New fixed costs
    var nc = { insurance:0, participant:0, training:0, siteFees:0, registration:0, total:0 };
    if (o.newCosts){
      var lv = o.newCosts;
      nc.insurance = NEW_COSTS.insurance[lv][i];
      nc.participant = ((units.wk + units.sig + units.ret + units.sr) * NEW_COSTS.partMulti[lv] + units.day * NEW_COSTS.partDay[lv] + (units.corp + units.sch) * NEW_COSTS.partTeam[lv]) * pi / LAKH;
      nc.training = NEW_COSTS.training[lv][i] + WFR_SEATS[lv][i] * (o.wfrSeat - 7500) / LAKH;
      nc.siteFees = (units.wk + units.day + units.sig * 3 + units.corp * 0.3) * NEW_COSTS.siteFee[lv] * pi / LAKH;
      nc.registration = NEW_COSTS.registration[lv][i];
      nc.total = nc.insurance + nc.participant + nc.training + nc.siteFees + nc.registration;
    }

    var opex = team + mkt + comm + fees + admin[i] + safety[i] + travel + bcOps[i] + cloud[i] + seva + monExtra + campRow.opex + nc.total;
    var e = gp - opex;
    var dep = 0, j; for (j = Math.max(0, i - 3); j <= i; j++) dep += cap4[j] / 4; for (j = 0; j <= i; j++) dep += cap8[j] / 8;
    cumEbit += e - dep;
    var tax = Math.max(0, TAX * cumEbit) - taxPaid; taxPaid += tax;
    var capex = cap4[i] + cap8[i], fcf = e - tax - capex, net = fcf - draw[i];
    cum += net; if (cum < minCum){ minCum = cum; lowYear = START + i; }
    years.push({ year:START+i, units:units, lines:r, rev:rev, gp:gp, gmPct:gp/rev, wkMargin:G.wk, team:team, mkt:mkt, comm:comm, fees:fees, seva:seva,
      monsoon:mon, monExtra:monExtra, camp:campRow, climb:{ lost:climbLost, kept:climbKept, safety:safety[i] }, cap4:cap4[i], cap8:cap8[i], newCosts:nc, opex:opex, ebitda:e, margin:e/rev, dep:dep, tax:tax, capex:capex, fcf:fcf, draw:draw[i], net:net, cum:cum });
  }
  var last = years[N - 1], pb = null;
  for (var y = 0; y < N; y++) if (years[y].cum >= 0){ pb = years[y].year; break; }
  if (pb === null) pb = last.net > 0 ? 2032 + Math.ceil(-last.cum / last.net) : 'never';
  if (typeof pb === 'number' && pb > 2040) pb = 'after 2040';
  return { years:years, pre:{ year:START-1, opex:PRE, cum:-PRE }, invest:Math.max(0, BUFFER - minCum), low:minCum, lowYear:lowYear, payback:pb, gateA:gateA, opt:o };
}

/* Weekend margin at a lodge cost and price (2028, partner lodge), and the price that holds a target margin */
function weekendMargin(lodge, price, other, nights){ other = other == null ? 6900 : other; nights = nights || 2; return 1 - (other + nights * lodge) / price; }
function weekendPriceFor(lodge, target, other, nights){ other = other == null ? 6900 : other; nights = nights || 2; return (other + nights * lodge) / (1 - target); }
function range(t, c){ var s = 0; Object.keys(t).forEach(function(k){ s += t[k][c]; }); return s; }

module.exports = runModel; module.exports.runModel = runModel;
module.exports.V33 = V33; module.exports.V34 = V34; module.exports.NO_CLIMB = NO_CLIMB; module.exports.WFR_SEATS = WFR_SEATS; module.exports.DEFAULTS = DEFAULTS; module.exports.CAMP_CAPEX = CAMP_CAPEX; module.exports.CAMP_OPEX = CAMP_OPEX; module.exports.NEW_COSTS = NEW_COSTS;
module.exports.weekendMargin = weekendMargin; module.exports.weekendPriceFor = weekendPriceFor;

if (require.main === module){
  var R = Math.round, MD = process.argv.indexOf('--md') >= 0;
  var ext = function(a, b){ var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; };
  var FX = DEFAULTS.fx, BUF = 75;
  var n0 = function(x){ var v = R(x); return (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-IN'); };
  var n1 = function(x){ return (Math.round(x * 10) / 10).toFixed(1).replace('-', '−'); };
  var arr = function(a, fn){ return a.map(fn || n0).join(' / '); };
  var Y = function(m, key){ return m.years.map(function(a){ return a[key]; }); };
  var pct = function(x){ return n0(x * 100) + '%'; };

  /* 1. Check: v3.4 with V33 equals v3.3 with V33, to the rupee (and v3.2 via {ai:1}) */
  var check = 'model-v33.js not found: check skipped';
  try {
    var v33 = require('./model-v33.js'), worst = 0;
    [[{ai:1}, 'v3.2'], [V33, 'v3.3'], [ext(V33, {basecamp:false}), 'v3.3 asset-light'], [ext(V33, {vm:.65}), 'v3.3 -35%'], [ext(V33, {bcDelay:1, corpVol:.5}), 'v3.3 deferred, Teams half']].forEach(function(c){
      var a = v33(c[0]), b = runModel(c[0]);
      worst = Math.max(worst, Math.abs(a.invest - b.invest), Math.abs(a.low - b.low));
      if (a.payback !== b.payback || a.lowYear !== b.lowYear) throw new Error('payback or low year differs: ' + c[1]);
      a.years.forEach(function(ya, i){ var yb = b.years[i];
        ['rev','gp','team','opex','ebitda','dep','tax','capex','fcf','net','cum'].forEach(function(k){ worst = Math.max(worst, Math.abs(ya[k] - yb[k])); });
        Object.keys(ya.lines).forEach(function(k){ worst = Math.max(worst, Math.abs(ya.lines[k] - yb.lines[k])); });
      });
    });
    if (worst * LAKH >= 1) throw new Error('v3.4 does not reproduce v3.3: largest gap ₹' + R(worst * LAKH));
    check = 'runModel(V33) and runModel({ai:1}) in v3.4 equal model-v33.js (largest gap ₹' + (worst * LAKH).toFixed(6) + ', 5 cases)';
  } catch (err){ if (/not reproduce|differs/.test(err.message)) throw err; }

  var b33 = runModel(V33), b34 = runModel(V34);
  var S = [];  // sections: [title, header[], rows[][]]
  var hl = function(m){ var y = m.years; return [n0(m.invest), n0(-m.low) + ' (' + m.lowYear + ')', arr(Y(m,'rev')), arr(Y(m,'ebitda')) + ' (' + pct(y[4].margin) + ')', arr(Y(m,'capex')), m.payback, n0(m.pre.cum) + ' / ' + arr(Y(m,'cum')), arr(Y(m,'tax'))]; };
  var h33 = hl(b33), h34 = hl(b34);
  S.push(['v3.3 base vs v3.4 base (₹ lakh)', ['', 'v3.3 base', 'v3.4 base'], [
    ['Investment (peak need incl. ₹75 lakh buffer)', h33[0], h34[0]],
    ['Low point of cumulative cash (year)', h33[1], h34[1]],
    ['Revenue 2028 / 29 / 30 / 31 / 32', h33[2], h34[2]],
    ['EBITDA 2028 / 29 / 30 / 31 / 32 (2032 margin)', h33[3], h34[3]],
    ['Capex 2028 / 29 / 30 / 31 / 32', h33[4], h34[4]],
    ['Payback', h33[5], h34[5]],
    ['Cumulative cash 2027 / 28 / 29 / 30 / 31 / 32', h33[6], h34[6]],
    ['Tax 2028 / 29 / 30 / 31 / 32', h33[7], h34[7]]
  ]]);

  var brow = function(name, m, prev){ var y = m.years; return [name, n0(m.invest), (prev ? (m.invest - prev.invest >= 0 ? '+' : '') + n0(m.invest - prev.invest) : ''), n0(y[4].rev), n0(y[4].ebitda) + ' (' + pct(y[4].margin) + ')', (prev ? (y[4].ebitda - prev.years[4].ebitda >= 0 ? '+' : '') + n1(y[4].ebitda - prev.years[4].ebitda) : ''), arr(Y(m,'ebitda')), m.payback]; };
  var bh = ['Step', 'Investment', 'Change', '2032 revenue', '2032 EBITDA', 'Change', 'EBITDA 2028–32', 'Payback'];
  var cl = ext(V33, { ciFte:.25, climbAssetCut:[6,3,3,3,3], climbSafety:.5, climbShare:.25, climbKeep:.4, climbKeepGm:.35 });
  var steps = [['v3.3 base', V33], ['+ climbing scaled to First Rope', cl], ['+ WFR at ₹26,100 a seat = v3.4 base', V34]];
  var prev = null, rows = []; steps.forEach(function(s){ var m = runModel(s[1]); rows.push(brow(s[0], m, prev)); prev = m; });
  S.push(['Bridge v3.3 → v3.4, each change added in turn', bh, rows]);
  var csteps = [['v3.3 base', {}], ['+ instructor 1 → 0.25 FTE', {ciFte:.25}], ['+ climbing hardware out of launch assets', {climbAssetCut:[6,3,3,3,3]}], ['+ climbing safety line halved', {climbSafety:.5}], ['+ Weekend and Day add-ons 15% lower', {climbKeep:.4}], ['+ First Rope at 35% margin', {climbKeepGm:.35}]];
  var acc = V33; prev = null; rows = []; csteps.forEach(function(s){ acc = ext(acc, s[1]); var m = runModel(acc); rows.push(brow(s[0], m, prev)); prev = m; });
  S.push(['Climbing step in parts', bh, rows]);

  var sh = ['Case (on the v3.4 base)', 'Investment', 'Low point (year)', '2032 revenue', '2032 EBITDA', 'EBITDA 2028–32', 'Payback', 'Same case on v3.3: investment / 2032 EBITDA / payback'];
  var srow = function(name, o){ var m = runModel(o), y = m.years, d = {}, k, on33 = true;
    for (k in o) if (o[k] !== V34[k]) d[k] = o[k];
    for (k in d) if (/^climb(Share|Wall)$/.test(k)) on33 = false;   // these do nothing on v3.3 (no climbing cut there)
    var c = on33 ? runModel(ext(V33, d)) : null;
    return [name, n0(m.invest), n0(-m.low) + ' (' + m.lowYear + ')', n0(y[4].rev), n0(y[4].ebitda) + ' (' + pct(y[4].margin) + ')', arr(Y(m,'ebitda')), m.payback,
      c ? n0(c.invest) + ' / ' + n0(c.years[4].ebitda) + ' / ' + c.payback : '–']; };
  var sc = [
    ['v3.4 base', V34],
    ['Asset-light (no basecamp), with the camp', ext(V34, {basecamp:false})],
    ['Asset-light, no camp', ext(V34, {basecamp:false, camp:false})],
    ['Bookings 35% lower', ext(V34, {vm:.65})],
    ['Asset-light with camp + bookings 35% lower', ext(V34, {basecamp:false, vm:.65})],
    ['Severe (half volume, prices −20%)', ext(V34, {vm:.5, pm:.8})],
    ['Teams at 50% volume', ext(V34, {corpVol:.5})],
    ['Journeys at 50% volume', ext(V34, {sigVol:.5})],
    ['Journeys and Teams both at 50%', ext(V34, {sigVol:.5, corpVol:.5})],
    ['Climbing dropped entirely', ext(V34, NO_CLIMB)],
    ['Climbing share 15% of Weekend and Day add-ons', ext(V34, {climbShare:.15})],
    ['Climbing share 35%', ext(V34, {climbShare:.35})],
    ['First Rope, basecamp wall dropped', ext(V34, {climbWall:false})],
    ['Camp at high cost (95 capex, 52 a year)', ext(V34, {campCapex:95, campFixed:52})],
    ['Camp at low cost (45 capex, 27 a year)', ext(V34, {campCapex:45, campFixed:27})],
    ['No camp (basecamp Oct 2030)', ext(V34, {camp:false})],
    ['Basecamp deferred one year (Oct 2031), camp kept', ext(V34, {bcDelay:1})]
  ];
  S.push(['Scenarios on the v3.4 base', sh, sc.map(function(s){ return srow(s[0], s[1]); })]);

  var L = [['Weekend','wk'],['Day','day'],['Journey','sig'],['Teams','corp'],['Retreat','ret'],['Short retreat','sr'],['Schools','sch'],['Add-ons','add']];
  var lrows = function(m){ var y = m.years[4], tot = 0, out = L.map(function(l){ tot += y.lines[l[1]]; return [l[0], n0(y.lines[l[1]]), pct(y.lines[l[1]] / y.rev)]; });
    out.push(['Other (none in the model; camp, intl edition and fees sit in the lines above)', n0(y.rev - tot), pct((y.rev - tot) / y.rev)]); out.push(['Total', n0(y.rev), '100%']); return out; };
  var l33 = lrows(b33), l34 = lrows(b34);
  S.push(['Revenue by line in 2032 (₹ lakh, share)', ['Line', 'v3.3', 'share', 'v3.4', 'share'], l34.map(function(r, i){ return [r[0], l33[i][1], l33[i][2], r[1], r[2]]; })]);

  var cr = function(x){ return '₹' + (Math.round(x / 10) / 10).toFixed(1) + ' crore'; }, usd = function(x){ return 'about $' + (Math.round(x * LAKH / FX / 1e4) / 100).toFixed(2) + ' million'; };
  S.push(['Founder-facing headline (US$ at ₹' + FX + ', the model\'s rate)', ['', 'v3.3', 'v3.4'], [
    ['Investment needed', cr(b33.invest) + ' (' + usd(b33.invest) + ')', cr(b34.invest) + ' (' + usd(b34.invest) + ')'],
    ['2032 EBITDA (margin)', cr(b33.years[4].ebitda) + ' (' + pct(b33.years[4].margin) + ')', cr(b34.years[4].ebitda) + ' (' + pct(b34.years[4].margin) + ')'],
    ['2032 revenue', cr(b33.years[4].rev), cr(b34.years[4].rev)],
    ['Payback', b33.payback, b34.payback]
  ]]);

  var y34 = b34.years;
  var detail = [
    ['fte.ci (FTE)', '0 / 1 / 1 / 1 / 1', '0 / 0.25 / 0.25 / 0.25 / 0.25'],
    ['cap4 (4-year assets, camp in 2029)', arr(Y(b33,'cap4')), arr(Y(b34,'cap4'))],
    ['Climbing safety and insurance line', arr(Y(b33,'climb').map(function(c){ return c.safety; }), n1), arr(Y(b34,'climb').map(function(c){ return c.safety; }), n1)],
    ['Climbing add-on revenue lost', '–', arr(Y(b34,'climb').map(function(c){ return c.lost; }), n1)],
    ['First Rope revenue kept (35% margin)', '–', arr(Y(b34,'climb').map(function(c){ return c.kept; }), n1)],
    ['Training line (WFR, WFA, recert)', arr(Y(b33,'newCosts').map(function(c){ return c.training; }), n1), arr(Y(b34,'newCosts').map(function(c){ return c.training; }), n1)],
    ['Team cost', arr(Y(b33,'team')), arr(Y(b34,'team'))]
  ];
  S.push(['What moved inside the model, 2028–32 (₹ lakh)', ['Line', 'v3.3 base', 'v3.4 base'], detail]);

  if (MD){
    console.log('<!-- generated by node planning/model-v34.js --md; ' + check + ' -->');
    S.forEach(function(s){
      console.log('\n### ' + s[0] + '\n');
      console.log('| ' + s[1].join(' | ') + ' |'); console.log('|' + s[1].map(function(h, i){ return i ? '---:' : '---'; }).join('|') + '|');
      s[2].forEach(function(r){ console.log('| ' + r.join(' | ') + ' |'); });
    });
  } else {
    console.log('== Anapana model v3.4 (₹ lakh). Check: ' + check);
    S.forEach(function(s){
      console.log('\n== ' + s[0]);
      var w = s[1].map(function(h, i){ return Math.max.apply(null, [String(h).length].concat(s[2].map(function(r){ return String(r[i]).length; }))); });
      var fmt = function(r){ return '  ' + r.map(function(c, i){ c = String(c); var pad = Array(w[i] - c.length + 1).join(' '); return i ? pad + c : c + pad; }).join('  '); };
      console.log(fmt(s[1])); s[2].forEach(function(r){ console.log(fmt(r)); });
    });
  }
}
