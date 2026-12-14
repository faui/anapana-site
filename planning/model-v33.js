/* Anapana model v3.3 (14 Dec 2026): v3.2 plus the plan's response to research round 1
   (planning/research/friction-1-permissions.md, friction-2-market-name.md; decision log section 17).
   Amounts in ₹ lakh unless stated. Per-guest inputs are in ₹ at 2028 prices and rise 6% a year like prices.
   runModel({ai:1})  reproduces v3.2 exactly (every new input defaults to v3.2 behaviour).
   runModel(V33)     is the v3.3 base case (the recommended combination).
   Run: node planning/model-v33.js

   The research rests on search summaries only. Every new input below is a lead or a guess, marked as such. */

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
  newCosts: null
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

/* v3.3 base case: the recommended combination (decision log section 17). */
var V33 = {
  ai: 1,
  lodge: 8000, wkPrice: 36000,                      // (a) honest lodge cost; Weekend price that holds the margin
  camp: true, weakDiscount: 4000,                   // (b) camp from October 2029; without it weak routes would sell ₹4,000 lower
  closure: 0.20, refundShare: 0.5, monsoonDemand: 0.9, // (c) monsoon on private land, with closures
  newCosts: 'mid'                                   // (e)
  // (d) pricing options are tests, not in the base: Retreat ₹1,00,000, international edition, Teams at half.
};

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

  var fte = { ops:[.67,1,1,1,1], g:[1.4,4,6,8,9], s:[.67,2,3,4,4], m:[.67,1,1,1,1], f:[0,1,1,1,1], c:[0,0,1,1,1], ci:[0,1,1,1,1], pw:[0,.5,1,1,1], tech: o.ai ? [0,.5,1,1,1.5] : [0,1,1,1.5,2], cl:[0,.5,1,1,1] };
  var cost = { ops:30, g:7, s:8, m:12, f:10, c:12, ci:12, pw:12, tech:24, cl:10 };
  var cap4 = o.ai ? [78,27,27,27,27] : [128,44,34,34,34]; cap4 = cap4.slice();
  var mktFixed = o.ai ? [20,15,15,15,15] : [30,20,20,20,20], admin = [28,30,38,44,48], safety = [3,5,6,7,8], travel = 8, draw = [0,0,0,40,80], cloud = o.ai ? [7,9,11,13,15] : [4,6,8,10,12], SEVA = 0.01;
  var TAX = 0.2517, BUFFER = 75;
  var keys = ['wk','sig','corp','ret','sch','day','sr'];
  if (o.camp) cap4[o.campStart] += o.campCapex;

  var wkVolF = Math.pow(o.wkPrice / 30000, -o.wkElast), retVolF = Math.pow(o.retPrice / 75000, -o.retElast);
  var years = [], cum = -PRE, cumEbit = -PRE, taxPaid = 0, minCum = -PRE, lowYear = START - 1, gateA = null;
  for (var i = 0; i < N; i++){
    var pi = pm * Math.pow(1.06, i), wi = Math.pow(1.07, i);
    var units = {}, r = {}, rev = 0, gp = 0, P = {}, G = {};
    keys.forEach(function(k){ units[k] = vol[k][i] * vm; P[k] = price[k][i]; G[k] = gm[k][i]; });
    units.wk *= wkVolF; units.corp *= o.corpVol; units.ret *= retVolF;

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
    r.add = add; rev += add; gp += add * gmAdd[i];

    var team = 0; Object.keys(fte).forEach(function(k){ team += fte[k][i] * cost[k]; }); team *= wi;
    var mkt = mktFixed[i] + 0.08 * rev, comm = 0.12 * r.sig + o.intlExtraComm * intlRev, fees = 0.03 * rev, seva = SEVA * rev;

    // (e) New fixed costs
    var nc = { insurance:0, participant:0, training:0, siteFees:0, registration:0, total:0 };
    if (o.newCosts){
      var lv = o.newCosts;
      nc.insurance = NEW_COSTS.insurance[lv][i];
      nc.participant = ((units.wk + units.sig + units.ret + units.sr) * NEW_COSTS.partMulti[lv] + units.day * NEW_COSTS.partDay[lv] + (units.corp + units.sch) * NEW_COSTS.partTeam[lv]) * pi / LAKH;
      nc.training = NEW_COSTS.training[lv][i];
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
      monsoon:mon, monExtra:monExtra, camp:campRow, newCosts:nc, opex:opex, ebitda:e, margin:e/rev, dep:dep, tax:tax, capex:capex, fcf:fcf, draw:draw[i], net:net, cum:cum });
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

module.exports = runModel;
module.exports.V33 = V33; module.exports.DEFAULTS = DEFAULTS; module.exports.CAMP_CAPEX = CAMP_CAPEX; module.exports.CAMP_OPEX = CAMP_OPEX; module.exports.NEW_COSTS = NEW_COSTS;
module.exports.weekendMargin = weekendMargin; module.exports.weekendPriceFor = weekendPriceFor;

if (require.main === module){
  var R = Math.round, f = function(a){ return a.map(function(x){ return R(x); }).join(' / '); };
  var ext = function(a, b){ var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; return o; };
  var V32 = { ai:1 }, base32 = runModel(V32), base33 = runModel(V33);
  var row = function(m){ var y = m.years; return { inv:R(m.invest), rev:y.map(function(a){return a.rev;}), e:y.map(function(a){return a.ebitda;}), pb:m.payback, m32:R(y[4].margin*100) }; };
  var line = function(name, m){ var y = m.years; console.log(('  ' + name + '                                        ').slice(0, 42) + 'inv ' + ('    ' + R(m.invest)).slice(-5) + ' | rev28 ' + ('   ' + R(y[0].rev)).slice(-4) + ' rev32 ' + ('    ' + R(y[4].rev)).slice(-5) + ' | ebitda ' + f(y.map(function(a){return a.ebitda;})) + ' (' + R(y[4].margin*100) + '%) | payback ' + m.payback); };

  console.log('== Anapana model v3.3 (₹ lakh). Check: v3.2 reproduced by {ai:1}: invest ' + R(base32.invest) + ', 2032 EBITDA ' + R(base32.years[4].ebitda) + ', payback ' + base32.payback);
  console.log('\n== HEADLINE: v3.2 base vs v3.3 base (recommended combination)');
  [['v3.2 base', base32], ['v3.3 base', base33]].forEach(function(s){
    var m = s[1], y = m.years;
    console.log(' ' + s[0] + ': investment (peak need incl. ₹75 lakh buffer) ' + R(m.invest) + '; peak cash need ' + R(-m.low) + ' (' + m.lowYear + '); payback ' + m.payback);
    console.log('   revenue 2028-32 ' + f(y.map(function(a){return a.rev;})));
    console.log('   EBITDA  2028-32 ' + f(y.map(function(a){return a.ebitda;})) + '  margin ' + y.map(function(a){return R(a.margin*100);}).join('/') + '%');
    console.log('   capex ' + f(y.map(function(a){return a.capex;})) + '  cum cash ' + f(y.map(function(a){return a.cum;})));
  });

  console.log('\n== (a) Weekend margin, partner lodge, 2028 (other direct cost ₹6,900 + 2 nights x lodge)');
  [6000, 8000, 10000].forEach(function(L){
    console.log('  lodge ₹' + L + '/guest-night: margin at ₹30,000 ' + R(weekendMargin(L, 30000)*100) + '%, at ₹36,000 ' + R(weekendMargin(L, 36000)*100) + '%; price for the planned 37%: ₹' + R(weekendPriceFor(L, .37)/100)*100);
  });
  [6000, 8000, 10000].forEach(function(L){ line('lodge ' + L + ', price 30,000', runModel({ai:1, lodge:L})); });
  line('lodge 8000, price 36,000', runModel({ai:1, lodge:8000, wkPrice:36000}));
  line('lodge 10000, price 42,700', runModel({ai:1, lodge:10000, wkPrice:42700}));

  console.log('\n== (b) Mobile camp: capex ₹' + range(CAMP_CAPEX,0) + '/' + range(CAMP_CAPEX,1) + '/' + range(CAMP_CAPEX,2) + ' lakh (low/mid/high); running ₹' + range(CAMP_OPEX,0) + '/' + range(CAMP_OPEX,1) + '/' + range(CAMP_OPEX,2) + ' lakh a year');
  var cy = base33.years; console.log('  in v3.3 base: guest-nights ' + f(cy.map(function(a){return a.camp.gn;})) + '  occupancy ' + cy.map(function(a){return R(a.camp.occ*100);}).join('/') + '%');
  console.log('  camp gross gain ' + f(cy.map(function(a){return a.camp.gp;})) + '  camp opex ' + f(cy.map(function(a){return a.camp.opex;})) + '  camp EBITDA ' + f(cy.map(function(a){return a.camp.ebitda;})));
  var noCamp = ext(V33, { camp:false });
  var sc = [
    ['camp + basecamp Oct 2030 (v3.3)', V33],
    ['no camp, basecamp Oct 2030', noCamp],
    ['camp + basecamp Oct 2031', ext(V33, { bcDelay:1 })],
    ['camp, no basecamp', ext(V33, { basecamp:false })],
    ['no camp, no basecamp', ext(noCamp, { basecamp:false })],
    ['camp high cost (95 capex, 52/yr)', ext(V33, { campCapex:95, campFixed:52 })],
    ['camp low cost (45 capex, 27/yr)', ext(V33, { campCapex:45, campFixed:27 })]
  ];
  sc.forEach(function(s){ line(s[0], runModel(s[1])); });
  // incremental payback of each asset
  var incr = function(withO, withoutO, capexName){
    var a = runModel(withO).years, b = runModel(withoutO).years, c = 0, out = [];
    for (var i = 0; i < 5; i++){ c += (a[i].ebitda - a[i].capex) - (b[i].ebitda - b[i].capex); out.push(c); }
    var slope = (a[4].ebitda - b[4].ebitda) - (a[4].capex - b[4].capex);
    var lastNeg = -1; for (var q = 0; q < 5; q++) if (out[q] < 0) lastNeg = q;
    return { cum:out, pb: c >= 0 ? 2029 + lastNeg : (slope > 0 ? 2032 + Math.ceil(-c / slope) : 'never') };
  };
  var ic = incr(V33, noCamp), ib = incr(V33, ext(V33, { basecamp:false })), ibl = incr(ext(V33,{basecamp:false}), ext(noCamp,{basecamp:false}));
  console.log('  (incremental, pre-tax: EBITDA less capex against the same case without the asset)');
  console.log('  camp alone (with basecamp): cumulative EBITDA less capex ' + f(ic.cum) + ' -> pays back ' + ic.pb);
  console.log('  camp alone (no basecamp):   cumulative ' + f(ibl.cum) + ' -> pays back ' + ibl.pb);
  console.log('  basecamp alone (camp in both): cumulative ' + f(ib.cum) + ' -> pays back ' + ib.pb);

  console.log('\n== (c) Monsoon realism (v3.2 otherwise). 2028 pilots planned ' + R(base32.gateA.planned) + ' guests; Gate A needs 40');
  [[0,1],[.15,.9],[.20,.9],[.25,.9],[.25,.75]].forEach(function(p){
    var m = runModel({ ai:1, closure:p[0], monsoonDemand:p[1], refundShare:.5 }), m1 = runModel({ ai:1, closure:p[0], monsoonDemand:p[1], refundShare:1 });
    console.log('  closure ' + R(p[0]*100) + '%, demand ' + R(p[1]*100) + '%: 2028 revenue ' + R(m.years[0].rev) + ' (' + R(m.years[0].rev - base32.years[0].rev) + '), paying pilots ' + R(m.gateA.paying) + ' (all refunded: ' + R(m1.gateA.paying) + ', 2028 rev ' + R(m1.years[0].rev) + '), 2032 EBITDA ' + R(m.years[4].ebitda) + ', invest ' + R(m.invest));
  });
  console.log('  Gate A fails on numbers only if pilot demand falls below ' + R(40 / (base32.gateA.planned * (1 - .25)) * 100) + '% of plan (25% closures, all refunded)');

  console.log('\n== (d) Pricing options, each alone on v3.2');
  line('v3.2 base', base32);
  line('Retreats ₹1,00,000 from 2030', runModel({ ai:1, retPrice:100000 }));
  line('Intl Journey 30% at $3,800', runModel({ ai:1, intlShare:.3, intlUsd:3800 }));
  line('Intl Journey 30% at $4,200', runModel({ ai:1, intlShare:.3, intlUsd:4200 }));
  line('Intl Journey 30% at $4,500', runModel({ ai:1, intlShare:.3, intlUsd:4500 }));
  line('Teams volume 50%', runModel({ ai:1, corpVol:.5 }));
  console.log('  and on v3.3 base:');
  line('v3.3 + Retreats ₹1,00,000', runModel(ext(V33, { retPrice:100000 })));
  line('v3.3 + Intl 30% at $4,500', runModel(ext(V33, { intlShare:.3, intlUsd:4500 })));
  line('v3.3 + Teams 50%', runModel(ext(V33, { corpVol:.5 })));
  var pm = 4500 * 88 - 246000 * .63 - 95000 - .10 * 4500 * 88, pi2 = 4200 * 88 - 246000 * .63 - 95000 - .10 * 4200 * 88;
  console.log('  margin per Journey guest (2028): Indian edition ₹' + R(246000 * .37) + '; international $4,200 ₹' + R(pi2) + '; $4,500 ₹' + R(pm));

  console.log('\n== (e) New fixed costs (v3.2 otherwise), ₹ lakh 2028-32');
  ['low','mid','high'].forEach(function(lv){
    var m = runModel({ ai:1, newCosts:lv }), y = m.years;
    console.log('  ' + lv + ': total ' + f(y.map(function(a){return a.newCosts.total;})) + ' (insurance ' + f(y.map(function(a){return a.newCosts.insurance;})) + '; participant ' + f(y.map(function(a){return a.newCosts.participant;})) + '; training ' + f(y.map(function(a){return a.newCosts.training;})) + '; site fees ' + f(y.map(function(a){return a.newCosts.siteFees;})) + '; registration ' + f(y.map(function(a){return a.newCosts.registration;})) + ')  invest ' + R(m.invest) + ', 2032 EBITDA ' + R(y[4].ebitda));
  });

  console.log('\n== Bridge, v3.2 -> v3.3 base, each change added in turn');
  var steps = [['v3.2', {ai:1}], ['+ lodge 8,000', {lodge:8000}], ['+ Weekend 36,000', {wkPrice:36000}], ['+ honest weak-route discount', {weakDiscount:4000}], ['+ camp Oct 2029', {camp:true}], ['+ monsoon realism', {closure:.2, monsoonDemand:.9}], ['+ new fixed costs (mid)', {newCosts:'mid'}]];
  var acc = {}; steps.forEach(function(s){ acc = ext(acc, s[1]); line(s[0], runModel(acc)); });

  console.log('\n== Downside checks on v3.3 base');
  line('v3.3 bookings 35% lower', runModel(ext(V33, { vm:.65 })));
  line('v3.3 asset-light + camp, 35% lower', runModel(ext(V33, { vm:.65, basecamp:false })));
  line('v3.3 severe (half volume, prices -20%)', runModel(ext(V33, { vm:.5, pm:.8 })));
  line('v3.3 Weekend elasticity 1 (not 0.5)', runModel(ext(V33, { wkElast:1 })));
  line('v3.3 but Weekend kept at 30,000', runModel(ext(V33, { wkPrice:30000 })));
  line('v3.3 lodge 10,000 at Weekend 36,000', runModel(ext(V33, { lodge:10000 })));
  line('v3.3 new costs high', runModel(ext(V33, { newCosts:'high' })));
  line('v3.3 lean: no camp (cut first)', runModel(noCamp));
}
