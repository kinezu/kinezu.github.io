// Builds the support email address in the browser so simple scrapers reading the page source don't see it.
(function () {
  var u = ["derek", "hansen", "android"].join("");
  var d = ["gmail", "com"].join(".");
  var addr = u + "@" + d;
  document.querySelectorAll(".email").forEach(function (el) {
    var a = document.createElement("a");
    a.href = "mai" + "lto:" + addr + (el.dataset.subject ? "?subject=" + encodeURIComponent(el.dataset.subject) : "");
    a.textContent = el.dataset.button ? "Email us" : addr;
    if (el.dataset.button) a.className = "button";
    el.replaceChildren(a);
  });
})();
