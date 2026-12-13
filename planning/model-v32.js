/* Anapana model v3.2: pre-launch year 2027 (company, registrations, scouting, app build), monsoon pilots Jun-Sep 2028, full launch 6 Oct 2028, basecamp Oct 2030.
   Same operating assumptions as v3.1 shifted one year later, in launch-year (2028) prices. Amounts in ₹ lakh. Base case = {ai:1}. */
function runModel(opt){
  opt = opt || {};
  var vm = opt.vm == null ? 1 : opt.vm, pm = opt.pm == null ? 1 : opt.pm, basecamp = opt.basecamp !== false;
  var L = 1e5, N = 5;
  var vol = { wk:[160,500,1000,1400,1700], sig:[16,70,140,200,250], corp:[240,1200,2400,3200,3800], ret:[0,0,40,250,380], sch:[0,0,800,1500,2000], day:[220,350,650,950,1250], sr:[0,60,200,350,450] };
  var price = { wk:[30000,30000,30000,35000,35000], sig:[246000,246000,246000,246000,246000], corp:[15000,15000,15000,15000,15000], ret:[75000,75000,75000,75000,75000], sch:[6000,6000,6000,6000,6000], day:[7500,7500,7500,7500,7500], sr:[45000,45000,50000,50000,50000] };
  var gm = { wk:[.37,.37,.38,.47,.49], sig:[.37,.37,.39,.39,.39], corp:[.36,.36,.37,.44,.46], ret:[0,0,.50,.55,.55], sch:[0,0,.30,.30,.30], day:[.40,.40,.42,.52,.55], sr:[.40,.40,.50,.52,.52] };
  var addon = { wk:[3000,3500,4000,5000,5000], sig:[5000,15000,15000,18000,18000], ret:[0,0,8000,10000,10000], day:[1300,1300,1500,1800,1800], sr:[0,4000,5000,6000,6000], corp:[0,800,800,1000,1000] };
  var gmAdd = [.50,.50,.50,.60,.60];
  var bcOps = [0,0,40,85,92], cap4 = opt.ai ? [78,27,27,27,27] : [128,44,34,34,34], cap8 = [0,80,340,45,70];
  if (!basecamp){
    vol.ret = [0,0,0,0,0]; gm.wk = [.37,.37,.37,.37,.37]; gm.corp = [.36,.36,.36,.36,.36]; gm.day=[.40,.40,.40,.40,.40];
    addon.wk=[3000,3500,4000,4000,4000]; addon.day=[1300,1300,1500,1500,1500]; gm.sr=[.40,.40,.40,.40,.40]; price.sr=[45000,45000,45000,45000,45000]; vol.sr=[0,60,150,250,300]; gmAdd=[.50,.50,.50,.50,.50];
    bcOps = [0,0,0,0,0]; cap8 = [0,0,0,45,0]; price.wk = [30000,30000,30000,30000,30000];
  }
  var fte = { ops:[.67,1,1,1,1], g:[1.4,4,6,8,9], s:[.67,2,3,4,4], m:[.67,1,1,1,1], f:[0,1,1,1,1], c:[0,0,1,1,1], ci:[0,1,1,1,1], pw:[0,.5,1,1,1], tech: opt.ai ? [0,.5,1,1,1.5] : [0,1,1,1.5,2], cl:[0,.5,1,1,1] };
  var cost = { ops:30, g:7, s:8, m:12, f:10, c:12, ci:12, pw:12, tech:24, cl:10 };
  var mktFixed = opt.ai ? [20,15,15,15,15] : [30,20,20,20,20], admin = [28,30,38,44,48], safety=[3,5,6,7,8], travel = 8, draw = [0,0,0,40,80], cloud= opt.ai ? [7,9,11,13,15] : [4,6,8,10,12], SEVA=0.01;
  var TAX = 0.2517, BUFFER = 75;
  var keys = ['wk','sig','corp','ret','sch','day','sr'];
  var START = 2028, PRE = opt.pre == null ? 17 : opt.pre;
  var years = [], cum = -PRE, cumEbit = -PRE, taxPaid = 0, minCum = -PRE, lowYear = START - 1;
  var pre = { year:START-1, pre:true, rev:0, opex:PRE, ebitda:-PRE, tax:0, capex:0, fcf:-PRE, draw:0, net:-PRE, cum:-PRE };
  for (var i = 0; i < N; i++){
    var pi = pm * Math.pow(1.06, i), wi = Math.pow(1.07, i);
    var r = {}, rev = 0, gp = 0, units = {};
    keys.forEach(function(k){ units[k] = vol[k][i] * vm; r[k] = units[k] * price[k][i] * pi / L; rev += r[k]; gp += r[k] * gm[k][i]; });
    var add = 0; ['wk','sig','ret','day','sr','corp'].forEach(function(k){ add += units[k] * addon[k][i] * pi / L; });
    r.add = add; rev += add; gp += add * gmAdd[i];
    var team = 0; Object.keys(fte).forEach(function(k){ team += fte[k][i] * cost[k]; }); team *= wi;
    var mkt = mktFixed[i] + 0.08 * rev, comm = 0.12 * r.sig, fees = 0.03 * rev;
    var seva = SEVA * rev; var opex = team + mkt + comm + fees + admin[i] + safety[i] + travel + bcOps[i] + cloud[i] + seva;
    var e = gp - opex;
    var dep = 0, j; for (j = Math.max(0, i - 3); j <= i; j++) dep += cap4[j] / 4; for (j = 0; j <= i; j++) dep += cap8[j] / 8;
    cumEbit += e - dep;
    var tax = Math.max(0, TAX * cumEbit) - taxPaid; taxPaid += tax;
    var capex = cap4[i] + cap8[i], fcf = e - tax - capex, net = fcf - draw[i];
    cum += net; if (cum < minCum){ minCum = cum; lowYear = START + i; }
    years.push({ year:START+i, units:units, lines:r, rev:rev, gp:gp, gmPct:gp/rev, team:team, mkt:mkt, comm:comm, fees:fees, seva:seva, opex:opex, ebitda:e, margin:e/rev, dep:dep, tax:tax, capex:capex, fcf:fcf, draw:draw[i], net:net, cum:cum });
  }
  return { years:years, pre:pre, invest:Math.max(0, BUFFER - minCum), low:minCum, lowYear:lowYear };
}
module.exports = runModel;
if (require.main === module){
  var R=Math.round, f=function(a){return a.map(function(x){return R(x)}).join(' / ')};
  [['BASE',{ai:1}],['DOWN35',{ai:1,vm:.65}],['ASSET-LIGHT',{ai:1,basecamp:false}],['LIGHT DOWN35',{ai:1,vm:.65,basecamp:false}],['SEVERE',{ai:1,vm:.5,pm:.8}]].forEach(function(s){
    var m=runModel(s[1]), y=m.years;
    console.log('== '+s[0]+' pre-launch 2027 '+R(m.pre.opex)+' invest '+R(m.invest)+' low '+R(m.low)+' ('+m.lowYear+')');
    console.log(' rev   '+f(y.map(function(a){return a.rev})));
    console.log(' gm%   '+y.map(function(a){return R(a.gmPct*100)}).join(' / '));
    console.log(' opex  '+f(y.map(function(a){return a.opex})));
    console.log(' ebitda'+f(y.map(function(a){return a.ebitda}))+'  margin '+y.map(function(a){return R(a.margin*100)}).join('/'));
    console.log(' tax   '+f(y.map(function(a){return a.tax}))+' capex '+f(y.map(function(a){return a.capex})));
    console.log(' fcf   '+f(y.map(function(a){return a.fcf}))+' cum '+f(y.map(function(a){return a.cum})));
    if(s[0]==='BASE'){ ['wk','sig','corp','ret','sch','day','sr','add'].forEach(function(k){console.log('  line '+k+' '+f(y.map(function(a){return a.lines[k]}))+'  share2032 '+R(y[4].lines[k]/y[4].rev*100)+'%')});
      console.log('  team '+f(y.map(function(a){return a.team}))); var last=y[4]; console.log('  payback yr '+(2032+Math.ceil(-last.cum/last.net))); }
    else { var l=y[4]; console.log('  payback '+(l.cum>=0?'by 2032':(l.net<=0?'never':2032+Math.ceil(-l.cum/l.net)))); }
  });
}
