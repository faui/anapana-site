/* Anapana model v3.5 (14 Dec 2026, candidate): v3.4 plus the inputs of positioning v4 section 5.5 and the optimised
   catalogue of planning/research/catalogue-scoring.md.
   Built from planning/model-v34.js, which stays untouched. Amounts in ₹ lakh unless stated.
   Per-guest inputs are in ₹ at 2028 prices and rise 6% a year like prices; wages rise 7% a year.
   runModel(V34)     reproduces v3.4 exactly (every v3.5 input defaults to v3.4 behaviour; checked against model-v34.js on each run,
                     together with V33, {ai:1} and four v3.4 scenarios).
   runModel(V35)     is the v3.5 candidate base: V34 + guides tied to volume + a head teacher of standing + a kitchen lead
                     + priced practice removed + Schools cut + two basecamp treatments cut. Prices and the basecamp budget hold.
   Run: node planning/model-v35.js          (console summary)
        node planning/model-v35.js --md     (the tables of planning/model-v35-outputs.md)

   Most inputs are still leads or guesses, marked as such where they are defined. */

var LAKH = 1e5;

/* ---------- Inputs. Each is a named option; pass any of them to runModel() to build a scenario. ---------- */
var DEFAULTS = {
  // v3.2 switches (unchanged meaning)
  ai: 0, vm: 1, pm: 1, pre: 17, basecamp: true,
  bcDelay: 0,              // years the basecamp opens after Oct 2030 (1 = Oct 2031). Shifts its capex, running cost and every uplift.

  // (a) Weekend direct cost, built bottom-up, per guest (₹, 2028 prices). See model-v34.js for the full notes.
  lodge: 6000, wkNights: 2, wkOther: 6900, wkPrice: 30000, wkElast: 0.5, wkPartnerShare: 0.6, wkPilotPrice: 30000,

  // (b) Mobile tented camp (6 tents, 12 guests, October-May). See model-v34.js.
  camp: false, campStart: 1, campFirstFrac: 0.35, campCapex: 70, campFixed: 39, campSetup: 4, campVar: 2250,
  campWeakShare: 0.25, campJourneyNights: 2, campJourneyStay: 5000, campSrShare: 0.6, campSrSaving: 12000, campCapacity: 2400,
  weakDiscount: 0,

  // (c) Monsoon realism. See model-v34.js.
  closure: 0, refundShare: 0.5, monsoonDemand: 1, sunkShare: 0.25, moveCost: 0.05,
  pilotWk: 40, pilotDay: 180, monsoonShareWk: 0.20, monsoonShareDay: 0.35, gateAGuests: 40,

  // (d) Pricing options. See model-v34.js.
  retPrice: 75000, retElast: 0.5, intlShare: 0, intlUsd: 4200, fx: 88, intlExtraCost: 95000, intlExtraComm: 0.10, corpVol: 1,

  // (e) New fixed costs. See model-v34.js.
  newCosts: null, wfrSeat: 7500,

  // (f) Climbing scaled to First Rope. See model-v34.js.
  ciFte: 1, climbAssetCut: [0,0,0,0,0], climbSafety: 1, climbShare: 0.25, climbKeep: 1, climbKeepGm: null, climbWall: true,

  // (g) Downside input
  sigVol: 1,

  /* (h) v3.5 inputs (positioning v4 section 5.5 and the catalogue scoring). Defaults = v3.4 behaviour. */
  bcCapex: 420,            // BASECAMP BUILD, ₹ lakh (garden cottages, CAMP-05 proposed). v3.4 hard-codes 80 (2029: lease, design, planting,
                           //   services) + 340 (2030: build) in cap8. This scales both by bcCapex / 420. Positioning v4: low 350, mid 420,
                           //   high 550 (GUESS until two written contractor quotes before Gate B). The 45 (2031) and 70 (2032) in cap8 are
                           //   not scaled: 45 sits in the asset-light case too; 70 is the basecamp's 2032 addition (v3 cap8), kept as is.
  bcLife: 8,               // years over which the 8-year assets (cap8) are depreciated. 12 or 15 for buildings is a case. Tax timing only.
  pwFte: [0,.5,1,1,1],     // PRACTICE LEAD (head teacher), FTE by year. v3.4: 0 / 0.5 / 1 / 1 / 1 (v2's "practice and wellbeing lead").
  pwCost: 12,              //   ₹ lakh a year at 2028 wages. Positioning v4: a head teacher of real standing, ₹18-24 lakh (GUESS).
                           //   V35: 20, from launch (0.25 FTE in 2028 = October to December, so TEAM-03's "only operations head and
                           //   guides before launch" still holds; the 2028 pilots use freelance teachers inside wkOther).
  kitchenLead: [0,0,0,0,0],// KITCHEN LEAD for the house table (PROD-26 proposed), FTE by year. V35: 0 / 0.5 / 1 / 1 / 1 (hired mid-2029 to set
  kitchenCost: 12,         //   the lodge menus and open the camp kitchen in October 2029). ₹12 lakh at 2028 wages (GUESS, positioning v4 1.9).
  practiceShare: 0,        // share of Weekend, Day and Short-retreat add-on spend that was priced practice (private sit ₹3,000, breath clinic
                           //   ₹1,500), removed by PROD-25 (proposed). V35 0.03 (GUESS, positioning v4 5.5 #9; extended to Short retreats).
  retBodyTrim: 0,          // share of Retreat add-on spend lost when Potli and the Seasonal reset are cut from the basecamp Body menu.
                           //   V35 0.05 (GUESS: most of that spend moves to abhyanga with steam or shirodhara, which stay).
  schVol: 1,               // Schools volume multiplier. V35 0: Schools cut (catalogue scoring: lowest score of the core lines).
  guideLink: 0,            // GUIDES TIED TO VOLUME (positioning v4 5.5 #10). v3.4 holds guide FTE fixed by year (1.4 / 4 / 6 / 8 / 9), sized
                           //   for the v3.4 base plan. With guideLink = L, guide FTE = plan FTE x ((1 - L) + L x field guest-days / field
                           //   guest-days of the v3.4 base in that year). Field guest-days = Weekend x 3 + Day + Journey x 7 + Teams guest-days
                           //   + Short retreat x 3 + Schools student-days (Retreats excluded: basecamp staff sit in bcOps). V35 0.6: a fixed
                           //   core of 40% (head guides, training, cover for the season) and 60% that follows departures. Works both ways:
                           //   more guests need more guides (step-down and recovery cases are no longer flattered); fewer guests release some.
  guideLinkDown: null,     // variable share used for guest-days BELOW the catalogue plan. null = guideLink. V35 0.3: in a shortfall the load
                           //   per departure falls before the number of departures does (a departure of 8 needs the same guides as one of 12),
                           //   so only half the variable share is released. This keeps downside cases from being flattered by the link.
                           //   The catalogue plan = the v3.4 base guest-days less any line the catalogue cuts on purpose (Schools via
                           //   schVol): guides for a cut line are never hired, so that part uses guideLink in full. Formula, per year:
                           //   guide FTE = plan FTE x [ (1 - L) + L x plan/ref + Lv x (actual - plan)/ref ], Lv = L above plan, Ldown below.
  retGst: 0.05             // GST rate the guest pays on a basecamp Retreat. 0.05 = tour package (plan assumption). 0.18 = taxed as
                           //   accommodation (counsel L31, proposed): Retreat volume falls by ((1 + retGst) / 1.05) ^ -retElast. A flag case.
};

var CAMP_CAPEX = {
  guestTents:[18,22,27], ensuites:[5,6,7.5], commonTents:[6,8,10], kitchen:[3,4,5], staffTents:[1.5,2,2.5], power:[4,5,7],
  water:[1,1.5,2], vehicle:[0,10,14], safetyComms:[1.5,2,2.5], contingency:[4,9.5,15.5]
};
var CAMP_OPEX = { crew:[16,22,30], moves:[4,6,9], maintenance:[5,8,9], permits:[1,2,3], insurance:[1,1,1] };
var NEW_COSTS = {
  insurance:   { low:[3,4,5,6,7], mid:[5,6,8,10,11], high:[9,11,14,17,19] },
  partMulti:   { low:210, mid:350, high:525 }, partDay: { low:90, mid:150, high:225 }, partTeam: { low:60, mid:100, high:150 },
  training:    { low:[1.5,1.5,2,2,2.5], mid:[2.7,2.5,3,3.5,4], high:[4,4,5,5,6] },
  siteFee:     { low:100, mid:200, high:400 },
  registration:{ low:[1.5,2,1,1,1], mid:[3,3.5,1.5,1.5,1.5], high:[5,6,2.5,2.5,2.5] }
};
var WFR_SEATS = { low:[3,1,2,2,2], mid:[4,2,3,3,3], high:[6,3,4,4,4] };
var BC_CAPEX = { low:350, mid:420, high:550 };

function ext(a, b){ var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; }

/* v3.3 and v3.4 base cases, as in model-v34.js */
var V33 = { ai:1, lodge:8000, wkPrice:36000, camp:true, weakDiscount:4000, closure:0.20, refundShare:0.5, monsoonDemand:0.9, newCosts:'mid' };
var V34 = ext(V33, { ciFte:0.25, climbAssetCut:[6,3,3,3,3], climbSafety:0.5, climbShare:0.25, climbKeep:0.40, climbKeepGm:0.35, wfrSeat:26100 });
var NO_CLIMB = { ciFte:0, climbAssetCut:[6,3,3,3,3], climbSafety:0, climbKeep:0 };

/* v3.5 candidate base: V34 + positioning v4 inputs + the optimised catalogue (each step is a row of the bridge below) */
var V35_STEPS = [
  ['Guides tied to volume (60% variable up, 30% down)',            { guideLink: 0.6, guideLinkDown: 0.3 }],
  ['Head teacher of standing (₹20 lakh, from launch)',             { pwFte: [0.25,1,1,1,1], pwCost: 20 }],
  ['Kitchen lead for the house table (from mid-2029)',             { kitchenLead: [0,0.5,1,1,1], kitchenCost: 12 }],
  ['Priced practice removed (private sit, breath clinic)',         { practiceShare: 0.03 }],
  ['Schools cut',                                                  { schVol: 0 }],
  ['Basecamp Body menu trimmed (Potli, Seasonal reset)',           { retBodyTrim: 0.05 }]
];
var V35 = (function(){ var o = ext(V34, {}); V35_STEPS.forEach(function(s){ o = ext(o, s[1]); }); o.bcCapex = 420; o.bcLife = 8; return o; })();

/* Field guest-days of the v3.4 base, by year: the volume the fixed guide line was sized for (guideLink reference). */
var _refGD = null;
function refGuideDays(){ if (!_refGD) _refGD = runModel(V34).years.map(function(y){ return { gd:y.guideDays, sch:y.units.sch }; }); return _refGD; }

function runModel(opt){
  var o = {}, k; for (k in DEFAULTS) o[k] = DEFAULTS[k]; opt = opt || {}; for (k in opt) o[k] = opt[k];
  var vm = o.vm, pm = o.pm, N = 5, START = 2028, PRE = o.pre;

  var vol = { wk:[160,500,1000,1400,1700], sig:[16,70,140,200,250], corp:[240,1200,2400,3200,3800], ret:[0,0,40,250,380], sch:[0,0,800,1500,2000], day:[220,350,650,950,1250], sr:[0,60,200,350,450] };
  var price = { wk:[30000,30000,30000,35000,35000], sig:[246000,246000,246000,246000,246000], corp:[15000,15000,15000,15000,15000], ret:[75000,75000,75000,75000,75000], sch:[6000,6000,6000,6000,6000], day:[7500,7500,7500,7500,7500], sr:[45000,45000,50000,50000,50000] };
  var gm = { wk:[.37,.37,.38,.47,.49], sig:[.37,.37,.39,.39,.39], corp:[.36,.36,.37,.44,.46], ret:[0,0,.50,.55,.55], sch:[0,0,.30,.30,.30], day:[.40,.40,.42,.52,.55], sr:[.40,.40,.50,.52,.52] };
  var addon = { wk:[3000,3500,4000,5000,5000], sig:[5000,15000,15000,18000,18000], ret:[0,0,8000,10000,10000], day:[1300,1300,1500,1800,1800], sr:[0,4000,5000,6000,6000], corp:[0,800,800,1000,1000] };
  var gmAdd = [.50,.50,.50,.60,.60], bcOps = [0,0,40,85,92], cap8 = [0,80,340,45,70];
  // (h) basecamp build scaled by bcCapex (v3.4: 420 = 80 + 340)
  if (o.bcCapex !== 420){ var fB = o.bcCapex / 420; cap8[1] = 80 * fB; cap8[2] = 340 * fB; }
  var light = { 'vol.ret':[0,0,0,0,0], 'gm.wk':[.37,.37,.37,.37,.37], 'gm.corp':[.36,.36,.36,.36,.36], 'gm.day':[.40,.40,.40,.40,.40],
    'addon.wk':[3000,3500,4000,4000,4000], 'addon.day':[1300,1300,1500,1500,1500], 'gm.sr':[.40,.40,.40,.40,.40], 'price.sr':[45000,45000,45000,45000,45000],
    'vol.sr':[0,60,150,250,300], 'gmAdd':[.50,.50,.50,.50,.50], 'bcOps':[0,0,0,0,0], 'cap8':[0,0,0,45,0], 'price.wk':[30000,30000,30000,30000,30000],
    'gm.ret':[0,0,0,0,0], 'addon.ret':[0,0,0,0,0] };
  var bcW0 = [0,0,.25,1,1];
  var d = o.basecamp === false ? 99 : o.bcDelay;
  function adj(base, lt){ var r = []; for (var i = 0; i < N; i++){ var j = i - d; r.push(lt[i] + (j >= 0 ? base[j] - lt[j] : 0)); } return r; }
  var B = { vol:vol, gm:gm, addon:addon, price:price };
  Object.keys(light).forEach(function(key){
    var p = key.split('.');
    if (p.length === 1){ var a = adj(key === 'gmAdd' ? gmAdd : key === 'bcOps' ? bcOps : cap8, light[key]); if (key === 'gmAdd') gmAdd = a; else if (key === 'bcOps') bcOps = a; else cap8 = a; }
    else B[p[0]][p[1]] = adj(B[p[0]][p[1]], light[key]);
  });
  var bcW = []; for (var i0 = 0; i0 < N; i0++) bcW.push(i0 - d >= 0 ? bcW0[i0 - d] : 0);

  var fte = { ops:[.67,1,1,1,1], g:[1.4,4,6,8,9], s:[.67,2,3,4,4], m:[.67,1,1,1,1], f:[0,1,1,1,1], c:[0,0,1,1,1], ci:[0,o.ciFte,o.ciFte,o.ciFte,o.ciFte], pw:o.pwFte.slice(), tech: o.ai ? [0,.5,1,1,1.5] : [0,1,1,1.5,2], cl:[0,.5,1,1,1], k:o.kitchenLead.slice() };
  var cost = { ops:30, g:7, s:8, m:12, f:10, c:12, ci:12, pw:o.pwCost, tech:24, cl:10, k:o.kitchenCost };
  var cap4 = o.ai ? [78,27,27,27,27] : [128,44,34,34,34]; cap4 = cap4.slice();
  var mktFixed = o.ai ? [20,15,15,15,15] : [30,20,20,20,20], admin = [28,30,38,44,48], safety = [3,5,6,7,8], travel = 8, draw = [0,0,0,40,80], cloud = o.ai ? [7,9,11,13,15] : [4,6,8,10,12], SEVA = 0.01;
  var TAX = 0.2517, BUFFER = 75;
  var keys = ['wk','sig','corp','ret','sch','day','sr'];
  if (o.camp) cap4[o.campStart] += o.campCapex;
  safety = safety.map(function(x){ return x * o.climbSafety; });
  for (var q = 0; q < N; q++) cap4[q] -= o.climbAssetCut[q];
  if (o.climbWall === false && 2 + d < N) cap8[2 + d] -= 12;

  var wkVolF = Math.pow(o.wkPrice / 30000, -o.wkElast), retVolF = Math.pow(o.retPrice / 75000, -o.retElast);
  if (o.retGst !== 0.05) retVolF *= Math.pow((1 + o.retGst) / 1.05, -o.retElast);   // (h) GST flag on basecamp Retreats
  var refGD = o.guideLink > 0 ? refGuideDays() : null;
  var years = [], cum = -PRE, cumEbit = -PRE, taxPaid = 0, minCum = -PRE, lowYear = START - 1, gateA = null;
  for (var i = 0; i < N; i++){
    var pi = pm * Math.pow(1.06, i), wi = Math.pow(1.07, i);
    var units = {}, r = {}, rev = 0, gp = 0, P = {}, G = {};
    keys.forEach(function(k){ units[k] = vol[k][i] * vm; P[k] = price[k][i]; G[k] = gm[k][i]; });
    units.wk *= wkVolF; units.corp *= o.corpVol; units.ret *= retVolF; units.sig *= o.sigVol; units.sch *= o.schVol;

    var sPartner = 1 - (1 - o.wkPartnerShare) * bcW[i];
    var wkCost = (1 - gm.wk[i]) * price.wk[i] + sPartner * o.wkNights * (o.lodge - 6000) + (o.wkOther - 6900);
    P.wk = price.wk[i] + (o.wkPrice - 30000); G.wk = 1 - wkCost / P.wk;
    if (o.retPrice !== 75000){ var retCost = (1 - gm.ret[i]) * 75000; P.ret = o.retPrice; G.ret = gm.ret[i] > 0 ? 1 - retCost / o.retPrice : 0; }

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

    var intlRev = 0;
    if (o.intlShare > 0 && i >= 1){
      var s = o.intlShare, Pint = o.intlUsd * o.fx, Pind = P.sig, cInd = Pind * (1 - G.sig);
      rev -= r.sig; gp -= r.sig * G.sig;
      intlRev = units.sig * s * Pint * pi / LAKH;
      r.sig = units.sig * ((1 - s) * Pind + s * Pint) * pi / LAKH;
      rev += r.sig; gp += units.sig * ((1 - s) * Pind * G.sig + s * (Pint - cInd - o.intlExtraCost)) * pi / LAKH;
    }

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
      campRow.gp = saving + weakG * o.weakDiscount * pi / LAKH;
      campRow.opex = o.campFixed * wi * cover + (i === o.campStart ? o.campSetup : 0);
      campRow.ebitda = campRow.gp - campRow.opex; campRow.capex = i === o.campStart ? o.campCapex : 0;
    }

    var add = 0; ['wk','sig','ret','day','sr','corp'].forEach(function(k){ add += units[k] * addon[k][i] * pi / LAKH; });
    var climbSpend = (units.wk * addon.wk[i] + units.day * addon.day[i]) * pi / LAKH * o.climbShare;
    var climbLost = climbSpend * (1 - o.climbKeep), climbKept = climbSpend * o.climbKeep;
    add -= climbLost;
    // (h) priced practice out of the Mind menu; two basecamp treatments cut
    var pracLost = o.practiceShare ? (units.wk * addon.wk[i] + units.day * addon.day[i] + units.sr * addon.sr[i]) * pi / LAKH * o.practiceShare : 0;
    var bodyLost = o.retBodyTrim ? units.ret * addon.ret[i] * pi / LAKH * o.retBodyTrim : 0;
    add -= pracLost + bodyLost;
    r.add = add; rev += add; gp += add * gmAdd[i];
    if (o.climbKeepGm != null) gp += climbKept * (o.climbKeepGm - gmAdd[i]);

    // (h) guides tied to field guest-days
    var gd = units.wk * 3 + units.day + units.sig * 7 + units.corp + units.sr * 3 + units.sch, gF = 1;
    if (refGD){ var ref = refGD[i].gd, plan = ref - refGD[i].sch * (1 - o.schVol), Lu = o.guideLink, Ld = o.guideLinkDown != null ? o.guideLinkDown : Lu;
      gF = (1 - Lu) + Lu * plan / ref + (gd >= plan ? Lu : Ld) * (gd - plan) / ref; }
    var team = 0; Object.keys(fte).forEach(function(k){ team += fte[k][i] * (k === 'g' ? gF : 1) * cost[k]; }); team *= wi;
    var mkt = mktFixed[i] + 0.08 * rev, comm = 0.12 * r.sig + o.intlExtraComm * intlRev, fees = 0.03 * rev, seva = SEVA * rev;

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
    var dep = 0, j; for (j = Math.max(0, i - 3); j <= i; j++) dep += cap4[j] / 4; for (j = 0; j <= i; j++) dep += cap8[j] / o.bcLife;
    cumEbit += e - dep;
    var tax = Math.max(0, TAX * cumEbit) - taxPaid; taxPaid += tax;
    var capex = cap4[i] + cap8[i], fcf = e - tax - capex, net = fcf - draw[i];
    cum += net; if (cum < minCum){ minCum = cum; lowYear = START + i; }
    years.push({ year:START+i, units:units, lines:r, rev:rev, gp:gp, gmPct:gp/rev, wkMargin:G.wk, team:team, mkt:mkt, comm:comm, fees:fees, seva:seva,
      monsoon:mon, monExtra:monExtra, camp:campRow, climb:{ lost:climbLost, kept:climbKept, safety:safety[i] }, cap4:cap4[i], cap8:cap8[i], newCosts:nc,
      guideDays:gd, guideFte:fte.g[i] * gF, pwCostY:fte.pw[i] * cost.pw * wi, kitchenCostY:fte.k[i] * cost.k * wi, pracLost:pracLost, bodyLost:bodyLost,
      opex:opex, ebitda:e, margin:e/rev, dep:dep, tax:tax, capex:capex, fcf:fcf, draw:draw[i], net:net, cum:cum });
  }
  var last = years[N - 1], pb = null;
  for (var y = 0; y < N; y++) if (years[y].cum >= 0){ pb = years[y].year; break; }
  if (pb === null) pb = last.net > 0 ? 2032 + Math.ceil(-last.cum / last.net) : 'never';
  if (typeof pb === 'number' && pb > 2040) pb = 'after 2040';
  return { years:years, pre:{ year:START-1, opex:PRE, cum:-PRE }, invest:Math.max(0, BUFFER - minCum), low:minCum, lowYear:lowYear, payback:pb, gateA:gateA, opt:o };
}

/* Contribution per guest at 2028 prices, from the model's own inputs (₹). Variable overheads = paid media 8% + card fees 3%
   + Seva 1% of price, plus participant cover and site fees at mid; Journey also 12% agent commission. */
function unitEconomics(opt){
  var o = ext(DEFAULTS, opt || {}), mid = 'mid', pc = NEW_COSTS.partMulti[mid], pd = NEW_COSTS.partDay[mid], pt = NEW_COSTS.partTeam[mid], sf = NEW_COSTS.siteFee[mid];
  var wkP = o.wkPrice, wkDirect = o.wkOther + o.wkNights * o.lodge;
  var rows = [];
  function row(name, price, direct, extra, note){ var g = price - direct, v = price * 0.12 + extra, c = g - v; rows.push({ name:name, price:price, direct:direct, gm:g / price, gross:g, varOver:v, contrib:c, note:note }); }
  row('Weekend, partner lodge (₹' + o.lodge.toLocaleString('en-IN') + ' a guest-night)', wkP, wkDirect, pc + sf, '6,900 other + 2 nights');
  row('Weekend, weak route without the camp (₹' + o.weakDiscount.toLocaleString('en-IN') + ' lower)', wkP - o.weakDiscount, wkDirect, pc + sf, 'same cost, honest discount');
  row('Weekend in the camp (before camp fixed cost)', wkP, o.wkOther + o.wkNights * o.campVar, pc + sf, 'camp ₹2,250 a guest-night variable; ₹39 lakh a year fixed');
  row('Monsoon pilot Weekend 2028 (₹30,000)', o.wkPilotPrice, wkDirect, pc + sf, 'pilot price held');
  row('Day', 7500, 7500 * 0.60, pd + sf, 'model gm 40%');
  row('Journey (Indian edition)', 246000, 246000 * 0.63, 246000 * 0.12 + pc + sf * 3, 'model gm 37%, plus 12% commission');
  row('Teams, per guest-day', 15000, 15000 * 0.64, pt + sf * 0.3, 'model gm 36%');
  row('Teams offsite, 12 people x 2.5 days (30 guest-days)', 450000, 450000 * 0.64, 30 * (pt + sf * 0.3), 'model gm 36%');
  row('Short retreat, partner lodge', 45000, 45000 * 0.60, pc, 'model gm 40%');
  row('Short retreat in the camp (before camp fixed cost)', 45000, 45000 * 0.60 - o.campSrSaving, pc, 'saves ₹12,000 a guest');
  row('Retreat, basecamp (2031 margin 55%, before bcOps)', 75000, 75000 * 0.45, pc, 'model gm 50-55%');
  row('Schools, per student-day (2030)', 6000, 6000 * 0.70, pt, 'model gm 30%');
  return rows;
}

function weekendMargin(lodge, price, other, nights){ other = other == null ? 6900 : other; nights = nights || 2; return 1 - (other + nights * lodge) / price; }
function weekendPriceFor(lodge, target, other, nights){ other = other == null ? 6900 : other; nights = nights || 2; return (other + nights * lodge) / (1 - target); }

module.exports = runModel; module.exports.runModel = runModel;
module.exports.V33 = V33; module.exports.V34 = V34; module.exports.V35 = V35; module.exports.V35_STEPS = V35_STEPS; module.exports.NO_CLIMB = NO_CLIMB;
module.exports.WFR_SEATS = WFR_SEATS; module.exports.DEFAULTS = DEFAULTS; module.exports.CAMP_CAPEX = CAMP_CAPEX; module.exports.CAMP_OPEX = CAMP_OPEX;
module.exports.NEW_COSTS = NEW_COSTS; module.exports.BC_CAPEX = BC_CAPEX; module.exports.unitEconomics = unitEconomics;
module.exports.weekendMargin = weekendMargin; module.exports.weekendPriceFor = weekendPriceFor;

if (require.main === module){
  var R = Math.round, MD = process.argv.indexOf('--md') >= 0;
  var FX = DEFAULTS.fx;
  var n0 = function(x){ var v = R(x); return (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('en-IN'); };
  var n1 = function(x){ return (Math.round(x * 10) / 10).toFixed(1).replace('-', '−'); };
  var arr = function(a, fn){ return a.map(fn || n0).join(' / '); };
  var Y = function(m, key){ return m.years.map(function(a){ return a[key]; }); };
  var pct = function(x){ return n0(x * 100) + '%'; };
  var sg = function(x, f){ return (x >= 0 ? '+' : '') + (f || n0)(x); };

  /* 1. Check: v3.5 with v3.4's inputs equals model-v34.js, to the rupee */
  var check = 'model-v34.js not found: check skipped';
  try {
    var v34 = require('./model-v34.js'), worst = 0, cases = [[{ai:1}, 'v3.2'], [V33, 'v3.3'], [V34, 'v3.4'], [ext(V34, {basecamp:false}), 'v3.4 asset-light'],
      [ext(V34, {basecamp:false, camp:false}), 'v3.4 asset-light no camp'], [ext(V34, {vm:.65}), 'v3.4 -35%'], [ext(V34, {sigVol:.5, corpVol:.5}), 'v3.4 Journeys and Teams half'],
      [ext(V34, {bcDelay:1}), 'v3.4 deferred'], [ext(V34, {retPrice:100000, climbWall:false}), 'v3.4 Retreat 1 lakh, no wall']];
    cases.forEach(function(c){
      var a = v34(c[0]), b = runModel(c[0]);
      worst = Math.max(worst, Math.abs(a.invest - b.invest), Math.abs(a.low - b.low));
      if (a.payback !== b.payback || a.lowYear !== b.lowYear) throw new Error('payback or low year differs: ' + c[1]);
      a.years.forEach(function(ya, i){ var yb = b.years[i];
        ['rev','gp','team','opex','ebitda','dep','tax','capex','fcf','net','cum'].forEach(function(k){ worst = Math.max(worst, Math.abs(ya[k] - yb[k])); });
        Object.keys(ya.lines).forEach(function(k){ worst = Math.max(worst, Math.abs(ya.lines[k] - yb.lines[k])); });
      });
    });
    if (worst * LAKH >= 1) throw new Error('v3.5 does not reproduce v3.4: largest gap ₹' + R(worst * LAKH));
    check = 'runModel(V34), runModel(V33), runModel({ai:1}) and six v3.4 scenarios in v3.5 equal model-v34.js (largest gap ₹' + (worst * LAKH).toFixed(6) + ', ' + cases.length + ' cases)';
  } catch (err){ if (/not reproduce|differs/.test(err.message)) throw err; }

  var b34 = runModel(V34), b35 = runModel(V35);
  var S = [];
  var hl = function(m){ var y = m.years; return [n0(m.invest), n0(-m.low) + ' (' + m.lowYear + ')', arr(Y(m,'rev')), arr(Y(m,'ebitda')) + ' (' + pct(y[4].margin) + ')', arr(Y(m,'capex')), m.payback, n0(m.pre.cum) + ' / ' + arr(Y(m,'cum')), arr(Y(m,'tax'))]; };
  var h34 = hl(b34), h35 = hl(b35);
  S.push(['v3.4 base vs v3.5 candidate base (₹ lakh)', ['', 'v3.4 base', 'v3.5 candidate'], [
    ['Investment (peak need incl. ₹75 lakh buffer)', h34[0], h35[0]],
    ['Low point of cumulative cash (year)', h34[1], h35[1]],
    ['Revenue 2028 / 29 / 30 / 31 / 32', h34[2], h35[2]],
    ['EBITDA 2028 / 29 / 30 / 31 / 32 (2032 margin)', h34[3], h35[3]],
    ['Capex 2028 / 29 / 30 / 31 / 32', h34[4], h35[4]],
    ['Payback', h34[5], h35[5]],
    ['Cumulative cash 2027 / 28 / 29 / 30 / 31 / 32', h34[6], h35[6]],
    ['Tax 2028 / 29 / 30 / 31 / 32', h34[7], h35[7]]
  ]]);

  var yr = function(m){ var rows = [['2027 (pre-launch)', '0', n0(-m.pre.opex), '–', '0', n0(-m.pre.opex), n0(m.pre.cum)]];
    m.years.forEach(function(y){ rows.push([String(y.year), n0(y.rev), n0(y.ebitda), pct(y.margin), n0(y.capex), n0(y.net), n0(y.cum)]); }); return rows; };
  S.push(['v3.5 candidate base by year (₹ lakh)', ['Year', 'Revenue', 'EBITDA', 'Margin', 'Capex', 'Net cash', 'Cumulative cash'], yr(b35)]);
  S.push(['v3.4 base by year, for comparison (₹ lakh)', ['Year', 'Revenue', 'EBITDA', 'Margin', 'Capex', 'Net cash', 'Cumulative cash'], yr(b34)]);

  var brow = function(name, m, prev){ var y = m.years; return [name, n0(m.invest), (prev ? sg(m.invest - prev.invest) : ''), n0(y[4].rev), n0(y[4].ebitda) + ' (' + pct(y[4].margin) + ')', (prev ? sg(y[4].ebitda - prev.years[4].ebitda, n1) : ''), arr(Y(m,'ebitda')), m.payback]; };
  var bh = ['Step', 'Investment', 'Change', '2032 revenue', '2032 EBITDA', 'Change', 'EBITDA 2028–32', 'Payback'];
  var acc = V34, prev = runModel(V34), rows = [brow('v3.4 base', prev, null)];
  V35_STEPS.forEach(function(s){ acc = ext(acc, s[1]); var m = runModel(acc); rows.push(brow('+ ' + s[0], m, prev)); prev = m; });
  rows.push(['= v3.5 candidate base (basecamp ₹420 lakh, 8-year life: no change)', n0(b35.invest), '', n0(b35.years[4].rev), n0(b35.years[4].ebitda) + ' (' + pct(b35.years[4].margin) + ')', '', arr(Y(b35,'ebitda')), b35.payback]);
  S.push(['Bridge v3.4 → v3.5, each change added in turn', bh, rows]);

  // each step alone on V34 (order-free view)
  rows = V35_STEPS.map(function(s){ var m = runModel(ext(V34, s[1])); return [s[0], sg(m.invest - b34.invest), sg(m.years[4].ebitda - b34.years[4].ebitda, n1), arr(m.years.map(function(y, i){ return y.ebitda - b34.years[i].ebitda; }), n1), m.payback]; });
  S.push(['Each step alone on the v3.4 base (change against v3.4)', ['Step', 'Investment', '2032 EBITDA', 'EBITDA change 2028–32', 'Payback'], rows]);

  var sh = ['Case (on the v3.5 candidate)', 'Investment', 'Low point (year)', '2032 revenue', '2032 EBITDA', 'EBITDA 2028–32', 'Payback', 'Same case on v3.4: investment / 2032 EBITDA / payback'];
  var srow = function(name, delta, on34){ var m = runModel(ext(V35, delta)), y = m.years;
    var c = on34 === false ? null : runModel(ext(V34, delta));
    return [name, n0(m.invest), n0(-m.low) + ' (' + m.lowYear + ')', n0(y[4].rev), n0(y[4].ebitda) + ' (' + pct(y[4].margin) + ')', arr(Y(m,'ebitda')), m.payback,
      c ? n0(c.invest) + ' / ' + n0(c.years[4].ebitda) + ' / ' + c.payback : '–']; };
  var SC = [
    ['v3.5 candidate base', {}],
    ['Simpler stays (lodge ₹6,500 a guest-night, Weekend ₹36,000)', { lodge:6500 }],
    ['Simpler stays at ₹7,000', { lodge:7000 }],
    ['Bookings 35% lower', { vm:.65 }],
    ['Bookings 35% lower, guides not tied to volume (v3.4 method)', { vm:.65, guideLink:0 }],
    ['Bookings 35% lower, guides fully symmetric (60% both ways)', { vm:.65, guideLinkDown:null }],
    ['Journeys and Teams both at 50%', { sigVol:.5, corpVol:.5 }],
    ['Journeys at 50%', { sigVol:.5 }],
    ['Teams at 50%', { corpVol:.5 }],
    ['Teams at 80% (house-table refusals)', { corpVol:.8 }],
    ['Asset-light (no basecamp), with the camp', { basecamp:false }],
    ['Asset-light, no camp', { basecamp:false, camp:false }],
    ['No camp (basecamp Oct 2030)', { camp:false }],
    ['Asset-light with camp + bookings 35% lower', { basecamp:false, vm:.65 }],
    ['Retreat ₹60,000', { retPrice:60000 }],
    ['Retreat ₹1,00,000', { retPrice:100000 }],
    ['Retreat taxed at 18% GST (L31), price held', { retGst:0.18 }],
    ['Basecamp ₹350 lakh (low)', { bcCapex:350 }],
    ['Basecamp ₹550 lakh (high)', { bcCapex:550 }],
    ['Basecamp ₹550 lakh, 15-year life', { bcCapex:550, bcLife:15 }],
    ['Basecamp 12-year life', { bcLife:12 }],
    ['Basecamp deferred one year (Gate B2 fails), camp kept', { bcDelay:1 }],
    ['Schools kept (v3.4 volumes)', { schVol:1 }],
    ['Basecamp training wall dropped at Gate B (recommended)', { climbWall:false }],
    ['Bookings 20% lower (the stage thresholds use 80%)', { vm:.8 }],
    ['Step-down rejected by STRA-17: Weekend ₹30,000 at ₹6,500', { wkPrice:30000, lodge:6500 }],
    ['Step-down rejected: Weekend ₹27,000 at ₹5,000', { wkPrice:27000, lodge:5000 }],
    ['Severe (half volume, prices −20%)', { vm:.5, pm:.8 }]
  ];
  S.push(['Scenarios on the v3.5 candidate base', sh, SC.map(function(s){ return srow(s[0], s[1]); })]);

  var GL = [['Weekend ₹30,000 at ₹6,500 (volume up 9%)', { wkPrice:30000, lodge:6500 }], ['Weekend ₹27,000 at ₹5,000', { wkPrice:27000, lodge:5000 }],
    ['Weekend ₹27,000 at ₹5,000, elasticity 2', { wkPrice:27000, lodge:5000, wkElast:2 }], ['Bookings 35% lower', { vm:.65 }], ['Bookings 20% higher', { vm:1.2 }]];
  S.push(['Guides tied to volume: how far each volume case moves from its own base (on V35; change in investment / change in 2032 EBITDA, ₹ lakh)', ['Case', 'Guides fixed (v3.4 method)', 'V35 link (0.6 up, 0.3 down)', 'Fully symmetric (0.6 both ways)'],
    GL.map(function(g){ var f = function(x){ var b = runModel(ext(V35, x)), m = runModel(ext(V35, ext(g[1], x))); return sg(m.invest - b.invest) + ' / ' + sg(m.years[4].ebitda - b.years[4].ebitda); };
      return [g[0], f({ guideLink:0 }), f({}), f({ guideLinkDown:null })]; })]);

  var L = [['Weekend','wk'],['Day','day'],['Journey','sig'],['Teams','corp'],['Retreat','ret'],['Short retreat','sr'],['Schools','sch'],['Add-ons','add']];
  var lrows = function(m){ var y = m.years[4]; var out = L.map(function(l){ return [l[0], n0(y.lines[l[1]]), pct(y.lines[l[1]] / y.rev)]; }); out.push(['Total', n0(y.rev), '100%']); return out; };
  var l34 = lrows(b34), l35 = lrows(b35);
  S.push(['Revenue by line in 2032 (₹ lakh, share)', ['Line', 'v3.4', 'share', 'v3.5', 'share'], l35.map(function(r, i){ return [r[0], l34[i][1], l34[i][2], r[1], r[2]]; })]);

  var detail = [
    ['Guide FTE (fte.g)', arr(Y(b34,'guideFte'), n1), arr(Y(b35,'guideFte'), n1)],
    ['Field guest-days', arr(Y(b34,'guideDays')), arr(Y(b35,'guideDays'))],
    ['Practice lead (head teacher) cost', arr(Y(b34,'pwCostY'), n1), arr(Y(b35,'pwCostY'), n1)],
    ['Kitchen lead cost', arr(Y(b34,'kitchenCostY'), n1), arr(Y(b35,'kitchenCostY'), n1)],
    ['Priced practice revenue removed', '–', arr(Y(b35,'pracLost'), n1)],
    ['Basecamp Body revenue removed', '–', arr(Y(b35,'bodyLost'), n1)],
    ['Schools revenue', arr(b34.years.map(function(y){ return y.lines.sch; })), arr(b35.years.map(function(y){ return y.lines.sch; }))],
    ['Team cost', arr(Y(b34,'team')), arr(Y(b35,'team'))],
    ['Camp guest-nights (occupancy)', b34.years.map(function(y){ return n0(y.camp.gn) + ' (' + pct(y.camp.occ) + ')'; }).join(' / '), b35.years.map(function(y){ return n0(y.camp.gn) + ' (' + pct(y.camp.occ) + ')'; }).join(' / ')]
  ];
  S.push(['What moved inside the model, 2028–32 (₹ lakh unless stated)', ['Line', 'v3.4 base', 'v3.5 candidate'], detail]);

  var paying = function(m){ return m.years.map(function(y){ var u = y.units; return R(u.wk + u.day + u.sig + u.sr + u.ret + u.corp / 2.5 + u.sch / 3); }); };
  S.push(['Paying guests by year (people; Teams guest-days / 2.5, student-days / 3)', ['', 'v3.4', 'v3.5'], [['Guests 2028 / 29 / 30 / 31 / 32', arr(paying(b34)), arr(paying(b35))],
    ['Paid media and fees (8% + fixed) 2028 / 29 / 30 / 31 / 32', arr(Y(b34,'mkt')), arr(Y(b35,'mkt'))],
    ['Paid media per paying guest (₹)', b34.years.map(function(y, i){ return n0(y.mkt * LAKH / paying(b34)[i]); }).join(' / '), b35.years.map(function(y, i){ return n0(y.mkt * LAKH / paying(b35)[i]); }).join(' / ')]]]);

  var ue = unitEconomics(V35);
  S.push(['Contribution per guest at 2028 prices, from the model inputs (₹)', ['Product', 'Price', 'Direct cost', 'Gross margin', 'Variable overheads', 'Contribution', 'Basis'],
    ue.map(function(u){ return [u.name, n0(u.price), n0(u.direct), n0(u.gross) + ' (' + pct(u.gm) + ')', n0(u.varOver), n0(u.contrib), u.note]; })]);

  var cr = function(x){ return '₹' + (Math.round(x / 10) / 10).toFixed(1) + ' crore'; }, usd = function(x){ return 'about $' + (Math.round(x * LAKH / FX / 1e4) / 100).toFixed(2) + ' million'; };
  S.push(['Founder-facing headline (US$ at ₹' + FX + ', the model\'s rate)', ['', 'v3.4', 'v3.5 candidate'], [
    ['Investment needed', cr(b34.invest) + ' (' + usd(b34.invest) + ')', cr(b35.invest) + ' (' + usd(b35.invest) + ')'],
    ['2032 EBITDA (margin)', cr(b34.years[4].ebitda) + ' (' + pct(b34.years[4].margin) + ')', cr(b35.years[4].ebitda) + ' (' + pct(b35.years[4].margin) + ')'],
    ['2032 revenue', cr(b34.years[4].rev), cr(b35.years[4].rev)],
    ['Payback', b34.payback, b35.payback]
  ]]);

  if (MD){
    console.log('<!-- generated by node planning/model-v35.js --md; ' + check + ' -->');
    S.forEach(function(s){
      console.log('\n### ' + s[0] + '\n');
      console.log('| ' + s[1].join(' | ') + ' |'); console.log('|' + s[1].map(function(h, i){ return i ? '---:' : '---'; }).join('|') + '|');
      s[2].forEach(function(r){ console.log('| ' + r.join(' | ') + ' |'); });
    });
  } else {
    console.log('== Anapana model v3.5 (₹ lakh). Check: ' + check);
    S.forEach(function(s){
      console.log('\n== ' + s[0]);
      var w = s[1].map(function(h, i){ return Math.max.apply(null, [String(h).length].concat(s[2].map(function(r){ return String(r[i]).length; }))); });
      var fmt = function(r){ return '  ' + r.map(function(c, i){ c = String(c); var pad = Array(w[i] - c.length + 1).join(' '); return i ? pad + c : c + pad; }).join('  '); };
      console.log(fmt(s[1])); s[2].forEach(function(r){ console.log(fmt(r)); });
    });
  }
}
