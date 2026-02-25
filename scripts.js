/**
 * Study Material Scheduler – Tutorial – Shared scripts
 * Copy buttons, accordion, smooth scroll, fade-in
 */

(function () {
  "use strict";

  // Copy button for every code block
  function initCopyButtons() {
    document.querySelectorAll("pre").forEach(function (block) {
      if (block.querySelector(".copy-button")) return;
      var code = block.querySelector("code");
      if (!code) return;
      var button = document.createElement("button");
      button.className = "copy-button";
      button.setAttribute("type", "button");
      button.textContent = "Copy";
      button.addEventListener("click", function () {
        var text = code.textContent;
        navigator.clipboard.writeText(text).then(
          function () {
            button.textContent = "Copied!";
            button.classList.add("copied");
            setTimeout(function () {
              button.textContent = "Copy";
              button.classList.remove("copied");
            }, 2000);
          },
          function () {
            button.textContent = "Failed";
            setTimeout(function () {
              button.textContent = "Copy";
            }, 2000);
          }
        );
      });
      var wrapper = block.closest(".pre-wrapper");
      if (!wrapper) {
        wrapper = document.createElement("div");
        wrapper.className = "pre-wrapper";
        block.parentNode.insertBefore(wrapper, block);
        wrapper.appendChild(block);
      }
      wrapper.insertBefore(button, block);
    });
  }

  // Accordion: one open at a time
  function initAccordions() {
    document.querySelectorAll(".accordion-header").forEach(function (header) {
      header.addEventListener("click", function () {
        var item = header.closest(".accordion-item");
        var content = header.nextElementSibling;
        var isOpen = item && item.classList.contains("open");

        document.querySelectorAll(".accordion-item").forEach(function (other) {
          other.classList.remove("open");
          var otherContent = other.querySelector(".accordion-content");
          if (otherContent) otherContent.style.maxHeight = "";
        });

        if (!isOpen && content) {
          item.classList.add("open");
          content.style.maxHeight = content.scrollHeight + "px";
        }
      });
    });
  }

  // Smooth scroll for same-page anchor links
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      var href = anchor.getAttribute("href");
      if (href === "#") return;
      var target = document.querySelector(href);
      if (!target) return;
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // Fade-in on load
  function initFadeIn() {
    document.addEventListener("DOMContentLoaded", function () {
      document.body.classList.add("loaded");
    });
  }

  function init() {
    initCopyButtons();
    initAccordions();
    initSmoothScroll();
    initFadeIn();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
