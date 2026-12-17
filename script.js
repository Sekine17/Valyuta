const RATES = {
  USD: 1, AZN: 1.70, EUR: 0.86, GBP: 0.75, TRY: 42.5, RUB: 80,
  GEL: 2.70, KZT: 520, AED: 3.6725, CNY: 7.1, JPY: 155, CHF: 0.80, CAD: 1.38
};
const NAMES = {
  USD:"ABŞ dolları", AZN:"Azərbaycan manatı", EUR:"Avro", GBP:"Britaniya funtu",
  TRY:"Türk lirəsi", RUB:"Rusiya rublu", GEL:"Gürcü larisi", KZT:"Qazax tengəsi",
  AED:"BƏƏ dirhəmi", CNY:"Çin yuanı", JPY:"Yapon yeni", CHF:"İsveçrə frankı", CAD:"Kanada dolları"
};
const MAIN = Object.keys(RATES);
Object.assign(RATES, {
  EGP:48, SAR:3.75, QAR:3.64, KWD:0.307, BHD:0.376, OMR:0.385, JOD:0.709, ILS:3.4, IQD:1310,
  PKR:280, INR:88, BDT:122, LKR:300, NPR:140, THB:33, VND:26300, IDR:16500, MYR:4.2, SGD:1.3,
  PHP:57, KRW:1400, TWD:31, HKD:7.8, AUD:1.5, NZD:1.7, BRL:5.4, MXN:18.5, ARS:1400, CLP:950,
  COP:4000, PEN:3.5, UYU:40, PLN:3.7, CZK:21.5, HUF:345, RON:4.4, SEK:9.5, NOK:10.2, DKK:6.4,
  ISK:138, RSD:101, UAH:41.5, BYN:3.3, AMD:385, UZS:12500, KGS:87, TJS:9.5, MDL:17, MKD:53,
  ALL:83, BAM:1.68, MAD:9.2, TND:3.0, DZD:134, KES:129, NGN:1500, GHS:11, ZAR:17.5, ETB:150,
  TZS:2500, UGX:3600, MNT:3600, AFN:68, KHR:4000, BND:1.3, MVR:15.4, TMT:3.5
});
const COUNTRY_CUR = {"AF":"AFN","AO":"AOA","AL":"ALL","AD":"EUR","AE":"AED","AR":"ARS","AM":"AMD","TF":"EUR","AG":"XCD","AU":"AUD","AT":"EUR","AZ":"AZN","BI":"BIF","BE":"EUR","BJ":"XOF","BF":"XOF","BD":"BDT","BG":"EUR","BH":"BHD","BS":"BSD","BA":"BAM","BY":"BYN","BZ":"BZD","BO":"BOB","BR":"BRL","BB":"BBD","BN":"BND","BT":"BTN","BW":"BWP","CF":"XAF","CA":"CAD","CH":"CHF","CL":"CLP","CN":"CNY","CI":"XOF","CM":"XAF","CD":"CDF","CG":"XAF","CO":"COP","KM":"KMF","CV":"CVE","CR":"CRC","CU":"CUC","CY":"EUR","CZ":"CZK","DE":"EUR","DJ":"DJF","DM":"XCD","DK":"DKK","DO":"DOP","DZ":"DZD","EC":"USD","EG":"EGP","ER":"ERN","EH":"DZD","ES":"EUR","EE":"EUR","ET":"ETB","FI":"EUR","FJ":"FJD","FK":"FKP","FR":"EUR","GA":"XAF","GB":"GBP","GE":"GEL","GH":"GHS","GN":"GNF","GM":"GMD","GW":"XOF","GQ":"XAF","GR":"EUR","GD":"XCD","GL":"DKK","GT":"GTQ","GY":"GYD","HN":"HNL","HR":"EUR","HT":"HTG","HU":"HUF","ID":"IDR","IN":"INR","IE":"EUR","IR":"IRR","IQ":"IQD","IS":"ISK","IL":"ILS","IT":"EUR","JM":"JMD","JO":"JOD","JP":"JPY","KZ":"KZT","KE":"KES","KG":"KGS","KH":"KHR","KI":"AUD","KN":"XCD","KR":"KRW","KW":"KWD","LA":"LAK","LB":"LBP","LR":"LRD","LY":"LYD","LC":"XCD","LI":"CHF","LK":"LKR","LS":"LSL","LT":"EUR","LU":"EUR","LV":"EUR","MA":"MAD","MC":"EUR","MD":"MDL","MG":"MGA","MV":"MVR","MX":"MXN","MH":"USD","MK":"MKD","ML":"XOF","MT":"EUR","MM":"MMK","ME":"EUR","MN":"MNT","MZ":"MZN","MR":"MRU","MU":"MUR","MW":"MWK","MY":"MYR","NA":"NAD","NC":"XPF","NE":"XOF","NG":"NGN","NI":"NIO","NL":"EUR","NO":"NOK","NP":"NPR","NR":"AUD","NZ":"NZD","OM":"OMR","PK":"PKR","PA":"PAB","PE":"PEN","PH":"PHP","PW":"USD","PG":"PGK","PL":"PLN","PR":"USD","KP":"KPW","PT":"EUR","PY":"PYG","PS":"EGP","QA":"QAR","RO":"RON","RU":"RUB","RW":"RWF","SA":"SAR","SD":"SDG","SN":"XOF","SG":"SGD","SB":"SBD","SL":"SLL","SV":"USD","SM":"EUR","SO":"SOS","RS":"RSD","SS":"SSP","ST":"STN","SR":"SRD","SK":"EUR","SI":"EUR","SE":"SEK","SZ":"SZL","SC":"SCR","SY":"SYP","TD":"XAF","TG":"XOF","TH":"THB","TJ":"TJS","TM":"TMT","TL":"USD","TO":"TOP","TT":"TTD","TN":"TND","TR":"TRY","TV":"AUD","TW":"TWD","TZ":"TZS","UG":"UGX","UA":"UAH","UY":"UYU","US":"USD","UZ":"UZS","VA":"EUR","VC":"XCD","VE":"VES","VN":"VND","VU":"VUV","WS":"WST","YE":"YER","ZA":"ZAR","ZM":"ZMW","ZW":"BWP"};
const regionDn = (() => { try { return new Intl.DisplayNames(["az"], {type: "region"}); } catch (e) { return null; } })();
const curDn = (() => { try { return new Intl.DisplayNames(["az"], {type: "currency"}); } catch (e) { return null; } })();
const cname = cc => { try { return regionDn.of(cc) || cc; } catch (e) { return cc; } };
Object.keys(RATES).forEach(c => { if (!NAMES[c]) { try { NAMES[c] = curDn.of(c) || c; } catch (e) { NAMES[c] = c; } } });
const curName = c => { if (NAMES[c]) return NAMES[c]; try { return curDn.of(c) || c; } catch (e) { return c; } };
const sym = c => { try { return new Intl.NumberFormat("az", {style: "currency", currency: c, currencyDisplay: "narrowSymbol"}).formatToParts(1).find(x => x.type === "currency").value; } catch (e) { return c; } };
const $ = id => document.getElementById(id);
const amountEl = $("amount"), fromEl = $("from"), toEl = $("to");
const convert = (v, f, t) => v / RATES[f] * RATES[t];
const fmt = (n, max) => new Intl.NumberFormat("az-AZ", {maximumFractionDigits: max ?? 2, minimumFractionDigits: 2}).format(n);

MAIN.forEach(code => {
  [fromEl, toEl].forEach(sel => {
    const o = document.createElement("option");
    o.value = code; o.textContent = code + " — " + NAMES[code];
    sel.appendChild(o);
  });
});
fromEl.value = "USD"; toEl.value = "AZN";

let range = 7;
const picked = new Set(["AZN", "EUR", "GBP", "TRY"]);

/* ---------- Əsas çevirmə ---------- */
function update(){
  const from = fromEl.value, to = toEl.value, value = parseFloat(amountEl.value);
  const unit = convert(1, from, to);
  if (isNaN(value) || value < 0){
    $("fromText").textContent = ""; $("out").textContent = "Məbləği yaz";
  } else {
    $("fromText").textContent = fmt(value) + " " + from + " =";
    $("out").textContent = fmt(convert(value, from, to)) + " " + to;
  }
  $("rate").textContent = "1 " + from + " = " + fmt(unit, unit < 0.01 ? 6 : 4) + " " + to;
  renderMulti(); drawChart(); scheduleSave();
}

/* ---------- Bir neçə valyuta ---------- */
function renderChips(){
  $("chips").innerHTML = "";
  MAIN.forEach(code => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "btn"; b.textContent = code;
    b.setAttribute("aria-pressed", picked.has(code));
    b.onclick = () => { picked.has(code) ? picked.delete(code) : picked.add(code); renderChips(); renderMulti(); };
    $("chips").appendChild(b);
  });
}
function renderMulti(){
  const from = fromEl.value, value = parseFloat(amountEl.value);
  const codes = [...picked].filter(c => c !== from);
  if (isNaN(value) || !codes.length){
    $("multi").innerHTML = '<li class="empty">' + (codes.length ? "Məbləği yaz." : "Yuxarıdan valyuta seç.") + "</li>";
    return;
  }
  $("multi").innerHTML = codes.map(c =>
    "<li><span>" + c + " — " + NAMES[c] + "</span><strong>" + fmt(convert(value, from, c)) + "</strong></li>").join("");
}

/* ---------- Qrafik (nümunə) ---------- */
function rng(seed){ // mulberry32
  return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function hash(s){ let h = 7; for (const c of s) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; return h; }
function series(from, to, days){
  const n = days === 365 ? 52 : days, vol = days === 365 ? 0.016 : 0.006;
  const r = rng(hash(from + to + days)), end = convert(1, from, to), v = new Array(n);
  v[n - 1] = end;
  for (let i = n - 1; i > 0; i--) v[i - 1] = from === to ? end : v[i] * (1 + (r() - 0.5) * 2 * vol);
  return v;
}
function drawChart(){
  const from = fromEl.value, to = toEl.value, v = series(from, to, range);
  const min = Math.min(...v), max = Math.max(...v), span = (max - min) || 1;
  const W = 600, H = 200, p = 10;
  const pts = v.map((y, i) => [p + i * (W - 2 * p) / (v.length - 1), H - p - (y - min) / span * (H - 2 * p)]);
  const line = pts.map(a => a[0].toFixed(1) + "," + a[1].toFixed(1)).join(" ");
  $("chart").innerHTML =
    '<polygon points="' + p + "," + (H - p) + " " + line + " " + (W - p) + "," + (H - p) + '" fill="currentColor" opacity=".12"/>' +
    '<polyline points="' + line + '" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
  $("chartTitle").textContent = from + " → " + to;
  const d = new Date(), s = new Date(); s.setDate(d.getDate() - range);
  const f = x => x.toLocaleDateString("az-AZ", {day: "numeric", month: "short"});
  $("cFrom").textContent = f(s) + ": " + fmt(v[0], 4);
  $("cTo").textContent = f(d) + ": " + fmt(v[v.length - 1], 4);
  const ch = (v[v.length - 1] / v[0] - 1) * 100;
  $("cChg").textContent = (ch >= 0 ? "+" : "") + ch.toFixed(2).replace(".", ",") + "%";
}
$("ranges").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  range = +b.dataset.d;
  [...$("ranges").children].forEach(x => x.setAttribute("aria-pressed", x === b));
  drawChart();
});

/* ---------- Tarixçə ---------- */
let hist = [], timer = null;
try { hist = JSON.parse(localStorage.getItem("hist") || "[]"); } catch (e) {}
function saveHist(){ try { localStorage.setItem("hist", JSON.stringify(hist)); } catch (e) {} }
function renderHist(){
  $("hist").innerHTML = hist.length ? "" : '<li class="empty">Hələ çevirmə yoxdur.</li>';
  hist.forEach(h => {
    const li = document.createElement("li");
    li.innerHTML = '<button type="button"><span>' + fmt(h.a) + " " + h.f + " → " + h.t + "</span><strong>" + fmt(convert(h.a, h.f, h.t)) + "</strong></button>";
    li.firstChild.onclick = () => { amountEl.value = h.a; fromEl.value = h.f; toEl.value = h.t; update(); };
    $("hist").appendChild(li);
  });
}
function scheduleSave(){
  clearTimeout(timer);
  timer = setTimeout(() => {
    const a = parseFloat(amountEl.value);
    if (isNaN(a) || a <= 0) return;
    const e = {a, f: fromEl.value, t: toEl.value};
    const top = hist[0];
    if (top && top.a === e.a && top.f === e.f && top.t === e.t) return;
    hist.unshift(e); hist = hist.slice(0, 10); saveHist(); renderHist();
  }, 1500);
}
$("clearHist").onclick = () => { hist = []; saveHist(); renderHist(); };

/* ---------- Kalkulyator ---------- */
let expr = "";
const KEYS = ["7","8","9","÷","4","5","6","×","1","2","3","−","0",".","⌫","+","C","="];
function calc(s){
  const t = s.match(/\d*\.?\d+|\d+\.|[+\−×÷]/g) || [];
  const nums = [], ops = []; let i = 0;
  while (i < t.length){
    let sign = 1;
    if (t[i] === "−"){ sign = -1; i++; }
    if (i >= t.length || /[+\−×÷]/.test(t[i])) return NaN;
    nums.push(sign * parseFloat(t[i++]));
    if (i < t.length){ if (!/[+\−×÷]/.test(t[i])) return NaN; ops.push(t[i++]); }
  }
  if (ops.length >= nums.length) return NaN;
  for (let k = 0; k < ops.length;){
    if (ops[k] === "×" || ops[k] === "÷"){
      nums.splice(k, 2, ops[k] === "×" ? nums[k] * nums[k + 1] : nums[k] / nums[k + 1]); ops.splice(k, 1);
    } else k++;
  }
  let r = nums[0];
  ops.forEach((o, k) => { r = o === "+" ? r + nums[k + 1] : r - nums[k + 1]; });
  return r;
}
function showCalc(){
  $("calcPrev").textContent = expr;
  const r = expr ? calc(expr) : 0;
  $("calcOut").textContent = isNaN(r) ? (expr ? "…" : "0") : (isFinite(r) ? String(+r.toFixed(8)).replace(".", ",") : "Xəta");
}
KEYS.forEach(k => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = k;
  if ("÷×−+".includes(k) || k === "C" || k === "⌫") b.className = "op";
  if (k === "=") b.className = "eq";
  b.onclick = () => {
    if (k === "C") expr = "";
    else if (k === "⌫") expr = expr.slice(0, -1);
    else if (k === "="){ const r = calc(expr); if (isFinite(r)) expr = String(+r.toFixed(8)); }
    else if ("÷×−+".includes(k)){
      if (!expr && k !== "−") return;
      if (/[÷×−+]$/.test(expr)) expr = expr.slice(0, -1);
      expr += k;
    } else expr += k;
    showCalc();
  };
  $("keys").appendChild(b);
});
$("useCalc").onclick = () => {
  const r = calc(expr);
  if (isFinite(r) && r >= 0){ amountEl.value = +r.toFixed(8); update(); }
};

/* ---------- Hadisələr ---------- */
$("swap").addEventListener("click", e => {
  const t = fromEl.value; fromEl.value = toEl.value; toEl.value = t;
  e.currentTarget.classList.toggle("spin"); update();
});
[amountEl, fromEl, toEl].forEach(el => el.addEventListener("input", update));

/* ---------- Açıq / tünd rejim ---------- */
const root = document.documentElement, themeBtn = $("theme");
const mq = matchMedia("(prefers-color-scheme: dark)");
const current = () => root.dataset.theme || (mq.matches ? "dark" : "light");
const paint = () => { themeBtn.textContent = current() === "dark" ? "☀️" : "🌙"; };
try { const s = localStorage.getItem("theme"); if (s) root.dataset.theme = s; } catch (e) {}
themeBtn.addEventListener("click", () => {
  const next = current() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
  paint();
});

renderChips(); renderHist(); showCalc(); update(); paint();

/* ---------- Dünya xəritəsi ---------- */
const rateLine = (code, to) => { const u = convert(1, code, to); return "1 " + code + " = " + fmt(u, u < 0.01 ? 6 : 4) + " " + to; };
const countryList = Object.keys(COUNTRY_CUR).sort((a, b) => cname(a).localeCompare(cname(b), "az"));
function showCountry(cc){
  document.querySelectorAll("#worldmap path.sel").forEach(p => p.classList.remove("sel"));
  const pth = document.querySelector('#worldmap path[data-c="' + cc + '"]'); if (pth) pth.classList.add("sel");
  $("exSel").value = cc;
  const code = COUNTRY_CUR[cc];
  if (!code){ $("exInfo").innerHTML = "<h2>" + cname(cc) + "</h2><p class='empty'>Bu ölkə üçün valyuta məlumatı yoxdur.</p>"; return; }
  let html = "<h2>" + cname(cc) + "</h2><div class='big'>" + code + " · " + sym(code) + "</div><div>" + curName(code) + "</div>";
  if (RATES[code]){
    html += "<div class='facts'><div><small>Manatla</small><b>" + rateLine(code, "AZN") + "</b></div>" +
      "<div><small>Dollarla</small><b>" + rateLine(code, "USD") + "</b></div>" +
      "<div><small>Avro ilə</small><b>" + rateLine(code, "EUR") + "</b></div></div>";
  } else html += "<p class='note'>Bu valyutanın məzənnəsi bazada yoxdur.</p>";
  $("exInfo").innerHTML = html;
}
document.querySelectorAll("#worldmap path[data-c]").forEach(p => {
  const c = p.dataset.c; if (RATES[COUNTRY_CUR[c]]) p.classList.add("has");
});
$("worldmap").addEventListener("click", e => { const p = e.target.closest("path[data-c]"); if (p) showCountry(p.dataset.c); });
$("worldmap").addEventListener("mouseover", e => {
  const p = e.target.closest("path[data-c]"); if (!p) return;
  const c = p.dataset.c, k = COUNTRY_CUR[c]; $("mapHover").textContent = cname(c) + (k ? " — " + k : "");
});
$("worldmap").addEventListener("mouseleave", () => { $("mapHover").textContent = "Ölkənin üzərinə gətir."; });
$("exSel").innerHTML = countryList.map(c => '<option value="' + c + '">' + cname(c) + "</option>").join("");
$("exSel").addEventListener("change", () => showCountry($("exSel").value));

/* ---------- Səyahət planı ---------- */
const plList = countryList.filter(c => RATES[COUNTRY_CUR[c]]);
$("plCountry").innerHTML = plList.map(c => '<option value="' + c + '">' + cname(c) + " (" + COUNTRY_CUR[c] + ")</option>").join("");
$("plFrom").innerHTML = MAIN.map(c => '<option value="' + c + '">' + c + " — " + NAMES[c] + "</option>").join("");
$("plCountry").value = "TR"; $("plFrom").value = "AZN";
function plan(){
  const code = COUNTRY_CUR[$("plCountry").value], from = $("plFrom").value;
  const b = parseFloat($("plBudget").value), days = parseInt($("plDays").value, 10);
  const fee = Math.min(Math.max(parseFloat($("plFee").value) || 0, 0), 20);
  if (isNaN(b) || b < 0){ $("plLine").textContent = ""; $("plOut").textContent = "Büdcəni yaz"; $("plDay").textContent = ""; $("plRate").textContent = ""; return; }
  const net = b * (1 - fee / 100), got = convert(net, from, code);
  $("plLine").textContent = fmt(b) + " " + from + " ≈";
  $("plOut").textContent = fmt(got) + " " + code;
  $("plDay").textContent = days > 0 ? "Gündə təxminən " + fmt(got / days) + " " + code + " (" + fmt(net / days) + " " + from + ")" : "";
  $("plRate").textContent = rateLine(from, code) + (fee ? " · haqq " + fee + "%" : "");
}
["plCountry", "plFrom", "plBudget", "plDays", "plFee"].forEach(id => $(id).addEventListener("input", plan));

/* ---------- Səhifələr (hash) ---------- */
const VIEWS = ["converter", "explorer", "planner"];
function route(){
  let v = location.hash.slice(1); if (!VIEWS.includes(v)) v = "converter";
  VIEWS.forEach(n => { $("view-" + n).hidden = n !== v; });
  document.querySelectorAll(".nav a").forEach(a => { if (a.dataset.v === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
plan(); showCountry("AZ"); route();