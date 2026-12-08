/* Light/dark toggle. Adds a button to the masthead menu, remembers the choice,
   and otherwise follows the operating-system setting. */
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function current() { return root.getAttribute("data-theme") || (mq.matches ? "dark" : "light"); }

  function init() {
    var menu = document.querySelector(".greedy-nav .visible-links");
    if (!menu) return;
    var li = document.createElement("li");
    li.className = "masthead__menu-item";
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    function label() {
      var dark = current() === "dark";
      btn.textContent = dark ? "Light" : "Dark";
      btn.setAttribute("aria-label", "Switch to " + (dark ? "light" : "dark") + " mode");
    }
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      label();
    });
    label();
    li.appendChild(btn);
    menu.appendChild(li);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
