(function () {
  var UKETSUKE = "";
  var MIHON = "";
  var PEJI = false;
  var BTN = { a: "無料で始める", b: "自分のお店の数字で試す" };
  var BTN_KIMARI = "a";

  var BASHO = ["x", "note", "mail", "pr", "cm", "yt", "ig", "line", "hp"];
  var q = location.search;
  var m = q.match(/[?&]src=([a-z0-9_-]{1,20})(?:&|$)/);
  var src = m && BASHO.indexOf(m[1]) >= 0 ? m[1] : "";
  var temoto = !/(^|\.)mssbworks\.com$/.test(location.hostname.replace(/\.$/, ""));
  var ato = !!UKETSUKE || (temoto && /[?&]miru=ato(?:&|$)/.test(q));
  var bm = q.match(/[?&]btn=([ab])(?:&|$)/);
  var btn = bm && temoto ? bm[1] : BTN_KIMARI;

  function tsukeru(u, s) {
    if (/[?&]src=/.test(u)) return u;
    var i = u.indexOf("#"), mae = i < 0 ? u : u.slice(0, i), ato2 = i < 0 ? "" : u.slice(i);
    return mae + (mae.indexOf("?") < 0 ? "?" : "&") + "src=" + s + ato2;
  }
  document.querySelectorAll("a[data-uketoru]").forEach(function (a) {
    var s = src || (document.getElementById("nagare") ? "lp" : "kinou");
    if (ato) {
      a.href = UKETSUKE ? tsukeru(UKETSUKE, s) : (document.getElementById("nagare") ? "#nagare" : "../#nagare");
      a.textContent = a.dataset.ji === "mijikai" ? "登録する" : BTN[btn];
      a.dataset.rondoLabel = (a.dataset.rondoLabel || "CTA") + " " + btn;
    }
  });
  if (ato) {
    document.documentElement.classList.add("lp-ato");
    document.querySelectorAll("[data-mae]").forEach(function (e) { e.hidden = true; });
    document.querySelectorAll("[data-ato]").forEach(function (e) { e.hidden = false; });
  }
  var mihonShita = temoto && /[?&]mihon=1(?:&|$)/.test(q);
  if (MIHON || mihonShita) {
    document.querySelectorAll("[data-mihon]").forEach(function (e) { e.hidden = false; });
    document.querySelectorAll("[data-mihon-nashi]").forEach(function (e) { e.hidden = true; });
    if (MIHON) document.querySelectorAll("a[data-mihon-a]").forEach(function (a) { a.href = MIHON; });
  }
  if (!PEJI && !(temoto && /[?&]peji=1(?:&|$)/.test(q))) {
    var P5 = "https://muku.mssbworks.com/", shita = document.querySelector("footer");
    document.querySelectorAll('a[href^="' + P5 + '"]').forEach(function (a) {
      var h = a.getAttribute("href").slice(P5.length), ashi = shita && shita.contains(a);
      if (ashi && h === "ryokin/") a.href = document.getElementById("ryokin") ? "#ryokin" : "../#ryokin";
      else if (ashi && h === "privacy/") a.href = "https://mssbworks.com/privacy/";
      else a.hidden = true;
    });
  }
  var mochi = [];
  if (src) mochi.push("src=" + src);
  if (temoto && /[?&]miru=ato(?:&|$)/.test(q)) mochi.push("miru=ato");
  if (temoto && bm) mochi.push("btn=" + btn);
  if (mochi.length) document.querySelectorAll('a[href^="kinou/"], a[href^="../"], a[href^="./"], nav.jan-tabi a').forEach(function (a) {
    var h = a.getAttribute("href"); if (/[?]/.test(h)) return;
    var i = h.indexOf("#"); a.setAttribute("href", (i < 0 ? h : h.slice(0, i)) + "?" + mochi.join("&") + (i < 0 ? "" : h.slice(i)));
  });

  var moto = document.currentScript && document.currentScript.dataset.page || "muku-lp";
  var t = document.createElement("script");
  t.src = "https://hello.mssbworks.com/heat.js";
  t.defer = true;
  t.dataset.page = moto === "muku-lp" && BASHO.indexOf(src) >= 0 ? "muku-lp-" + src : moto;
  t.dataset.spMax = "760";
  document.body.appendChild(t);
})();
