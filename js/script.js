/* =========================================================
   Anand R | Portfolio scripts
   1. Setup + theme toggle
   2. Navbar (scroll style, active link, close on click)
   3. Reveal-on-scroll
   4. Placeholder links (toast message)
   5. Contact form (validates, then opens your email app)
   6. Footer year
   7. Animated network background
   ========================================================= */

(function () {
  "use strict";

  var root = document.documentElement;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Tells the CSS that JavaScript is running (used by the reveal animation)
  root.classList.add("js");

  /* ---------- 1. THEME TOGGLE ---------- */
  var THEME_KEY = "portfolio-theme";
  var themeToggle = document.getElementById("themeToggle");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function getSavedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }

  function saveTheme(theme) {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage blocked: ignore */ }
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeColorMeta) themeColorMeta.setAttribute("content", theme === "light" ? "#f4f7ff" : "#060b18");
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
  }

  // Dark is the default; a saved choice wins
  applyTheme(getSavedTheme() === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      saveTheme(next);
    });
  }

  /* ---------- 2. NAVBAR ---------- */
  var nav = document.querySelector(".site-nav");
  var navLinks = document.querySelectorAll(".site-nav .nav-link");
  var navMenu = document.getElementById("navMenu");

  // Add a background to the navbar once the page is scrolled
  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Close the mobile menu after a link is tapped
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navMenu && navMenu.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  // Highlight the link of the section currently in the middle of the screen
  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var isCurrent = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("active", isCurrent);
          if (isCurrent) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- 3. REVEAL ON SCROLL ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);   // animate once only
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    // No observer support or reduced motion: just show everything
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- 4. PLACEHOLDER LINKS ---------- */
  var toast = document.getElementById("toast");
  var toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  // Any link with class "js-placeholder" has no real URL yet.
  // To activate one: set its href, then remove class "js-placeholder".
  document.querySelectorAll(".js-placeholder").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      showToast((link.getAttribute("data-label") || "This") + " link is coming soon.");
    });
  });

  /* ---------- 5. CONTACT FORM ---------- */
  // There is no server, so a valid form opens the visitor's email app with the message filled in.
  var CONTACT_EMAIL = "anandr24@karunya.edu";
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function setValidity(field, valid) {
    field.classList.toggle("is-invalid", !valid);
    field.setAttribute("aria-invalid", valid ? "false" : "true");
    return valid;
  }

  if (form) {
    var nameField = form.elements["name"];
    var emailField = form.elements["email"];
    var messageField = form.elements["message"];

    // Clear an error as soon as the visitor fixes it
    [nameField, emailField, messageField].forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.classList.contains("is-invalid")) field.classList.remove("is-invalid");
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      statusEl.textContent = "";
      statusEl.classList.remove("is-success");

      var nameOk = setValidity(nameField, nameField.value.trim() !== "");
      var emailOk = setValidity(emailField, isValidEmail(emailField.value.trim()));
      var messageOk = setValidity(messageField, messageField.value.trim() !== "");

      if (!(nameOk && emailOk && messageOk)) {
        // Move focus to the first problem
        [nameField, emailField, messageField].filter(function (f) {
          return f.classList.contains("is-invalid");
        })[0].focus();
        return;
      }

      var subject = "Portfolio enquiry from " + nameField.value.trim();
      var body = messageField.value.trim() +
        "\n\nFrom: " + nameField.value.trim() + " (" + emailField.value.trim() + ")";

      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      statusEl.classList.add("is-success");
      statusEl.textContent = "Your email app should open with the message ready to send. If it doesn't, write to " + CONTACT_EMAIL + ".";
      form.reset();
    });
  }

  /* ---------- 6. FOOTER YEAR ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 7. ANIMATED NETWORK BACKGROUND ---------- */
  // Slowly drifting nodes joined by faint lines, like a network map.
  var canvas = document.getElementById("bg-canvas");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var width = 0, height = 0, nodes = [], frameId = null;
    var LINK_DISTANCE = 140;

    function buildNodes() {
      var count = Math.min(70, Math.max(18, Math.floor((width * height) / 26000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25
        });
      }
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
      draw();
    }

    function draw() {
      // Line colour follows the current theme (see --net-rgb in style.css)
      var rgb = getComputedStyle(root).getPropertyValue("--net-rgb").trim() || "110, 160, 255";
      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x, dy = a.y - b.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = "rgba(" + rgb + "," + ((1 - dist / LINK_DISTANCE) * 0.22).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = "rgba(" + rgb + ",0.45)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step() {
      nodes.forEach(function (n) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      });
      draw();
      frameId = requestAnimationFrame(step);
    }

    function start() {
      if (frameId === null && !prefersReducedMotion.matches && !document.hidden) {
        frameId = requestAnimationFrame(step);
      }
    }

    function stop() {
      if (frameId !== null) { cancelAnimationFrame(frameId); frameId = null; }
    }

    // Resize (debounced)
    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    // Pause when the tab is hidden to save battery
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });

    // Redraw when the theme changes (matters when the animation is paused)
    new MutationObserver(draw).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    // Respect "reduce motion": draw one still frame, and pause the SVG packets too
    var heroSvg = document.querySelector(".topology svg");
    function applyMotionPreference() {
      if (prefersReducedMotion.matches) {
        stop();
        draw();
        if (heroSvg && heroSvg.pauseAnimations) heroSvg.pauseAnimations();
      } else {
        start();
        if (heroSvg && heroSvg.unpauseAnimations) heroSvg.unpauseAnimations();
      }
    }
    if (prefersReducedMotion.addEventListener) prefersReducedMotion.addEventListener("change", applyMotionPreference);

    resize();
    applyMotionPreference();
  }
})();
