/* Wolbert Systems (WS) — 5-Question Qualifying Lead Form (strictly DOM-safe textContent only) */
(function () {
  "use strict";

  var CONTACT_EMAIL = "hello@wolbertsystems.com";
  var form = document.getElementById("audit-form");
  var errorBox = document.getElementById("form-error");
  var resultBox = document.getElementById("form-result");
  var resultStatus = document.getElementById("result-status");
  var mailtoLink = document.getElementById("mailto-link");
  var copyBtn = document.getElementById("copy-brief-btn");
  var resetBtn = document.getElementById("reset-form-btn");
  var lastBriefText = "";
  var selections = {
    operation: "",
    outcome: "",
    obstacle: "",
    budget: ""
  };

  if (!form) {
    return;
  }

  function selectTile(tile) {
    var group = tile.getAttribute("data-group");
    var val = tile.getAttribute("data-value") || "";
    if (!group) {
      return;
    }
    var siblings = form.querySelectorAll('button.option-tile[data-group="' + group + '"]');
    for (var i = 0; i < siblings.length; i++) {
      siblings[i].setAttribute("aria-checked", siblings[i] === tile ? "true" : "false");
    }
    selections[group] = val;
  }

  var tiles = form.querySelectorAll("button.option-tile");
  for (var t = 0; t < tiles.length; t++) {
    tiles[t].addEventListener("click", function (ev) {
      selectTile(ev.currentTarget);
    });
  }

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.hidden = false;
    errorBox.scrollIntoView({ behavior: "auto", block: "nearest" });
  }

  function clearError() {
    errorBox.textContent = "";
    errorBox.hidden = true;
  }

  function buildBrief(data) {
    var lines = [
      "WOLBERT SYSTEMS — 5-QUESTION WORKFLOW AUDIT BRIEF",
      "-------------------------------------------------",
      "Name: " + data.name,
      "Contact: " + data.reply,
      "01 Operation: " + data.operation,
      "02 90-Day Outcome: " + data.outcome,
      "03 Main Obstacle: " + data.obstacle,
      "04 Budget Range: " + data.budget,
      "05 Notes: " + (data.notes || "(none)")
    ];
    return lines.join("\n");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearError();

    var data = {
      operation: selections.operation,
      outcome: selections.outcome,
      obstacle: selections.obstacle,
      budget: selections.budget,
      notes: (document.getElementById("notes").value || "").trim(),
      name: (document.getElementById("contact-name").value || "").trim(),
      reply: (document.getElementById("contact-reply").value || "").trim()
    };

    if (!data.operation) {
      showError("Please answer Question 01 (your operation type).");
      return;
    }
    if (!data.outcome) {
      showError("Please answer Question 02 (your 90-day outcome).");
      return;
    }
    if (!data.obstacle) {
      showError("Please answer Question 03 (what has held you back).");
      return;
    }
    if (!data.budget) {
      showError("Please answer Question 04 (your budget range).");
      return;
    }
    if (!data.name || !data.reply) {
      showError("Please enter your name and an email or cell number so we can reply.");
      return;
    }

    lastBriefText = buildBrief(data);
    var subject = "WS Workflow Audit — " + data.name + " (" + data.operation + ")";
    mailtoLink.setAttribute(
      "href",
      "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(lastBriefText)
    );

    resultStatus.textContent =
      "Ready for " +
      data.name +
      " (" +
      data.operation +
      " · " +
      data.budget +
      "). Click Open in Email App to send directly, or Copy Brief to paste into a text or email.";
    resultBox.hidden = false;
    resultBox.scrollIntoView({ behavior: "auto", block: "nearest" });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!lastBriefText) {
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastBriefText).then(
          function () {
            copyBtn.textContent = "Copied";
            window.setTimeout(function () {
              copyBtn.textContent = "Copy Brief";
            }, 1800);
          },
          function () {
            copyBtn.textContent = "Copy Unavailable";
          }
        );
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      form.reset();
      selections = { operation: "", outcome: "", obstacle: "", budget: "" };
      for (var i = 0; i < tiles.length; i++) {
        tiles[i].setAttribute("aria-checked", "false");
      }
      clearError();
      resultBox.hidden = true;
      lastBriefText = "";
    });
  }
})();
