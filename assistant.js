(function () {
  var KB = window.KB || [];
  var log = document.getElementById("log"), form = document.getElementById("chatform"),
      q = document.getElementById("q"), mode = document.getElementById("mode"),
      chips = document.getElementById("chips");
  if (!log || !form) return;
  var history = [], busy = false;
  var STOP = "a an and are as at be by can did do does for from has have how i in is it its me of on or tell that the this to was what when where which who why with you your about lakshya his he".split(" ");

  function add(role, text) {
    var d = document.createElement("div");
    d.className = "msg " + role;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function words(s) {
    return (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; });
  }
  function localAnswer(question) {
    var qw = words(question);
    if (!qw.length) return "Try asking about a project, skills, education or how to get in touch.";
    var scored = KB.map(function (c) {
      var tw = words(c.t), xw = words(c.x), s = 0;
      qw.forEach(function (w) {
        if (tw.indexOf(w) >= 0) s += 3;
        if (xw.indexOf(w) >= 0) s += 1;
      });
      return { c: c, s: s };
    }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    if (!scored.length) return "I don't have that on this site. You can ask Lakshya directly on LinkedIn.";
    return scored.slice(0, 2).map(function (o) {
      var t = o.c.x; if (t.length > 520) t = t.slice(0, 520).replace(/\s+\S*$/, "") + "...";
      return o.c.t + ": " + t;
    }).join("\n\n");
  }
  function ask(question) {
    if (busy || !question.trim()) return;
    busy = true;
    add("user", question);
    history.push({ role: "user", content: question });
    var a = localAnswer(question);
    add("bot", a);
    history.push({ role: "assistant", content: a });
    mode.textContent = "Answers are found by searching this site's content.";
    busy = false;
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); var v = q.value; q.value = ""; ask(v); });
  if (chips) chips.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (b) ask(b.getAttribute("data-q"));
  });
  add("bot", "Hi! Ask me about Lakshya's projects, skills, education or interests.");
})();
