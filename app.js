// app.js
// Browser logic. No framework, no build step, no network call: the coach set is
// a static JSON file fetched from this same origin, and nothing a user types is
// sent anywhere or stored. See docs/ADR-002.md.

import { assess } from "./assess.js";

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const form = $("profile-form");
  const statusLine = $("status");
  let data = null;

  function setStatus(message, tone) {
    statusLine.textContent = message;
    if (tone) statusLine.setAttribute("data-tone", tone);
    else statusLine.removeAttribute("data-tone");
  }

  async function loadCoaches() {
    try {
      const response = await fetch("data/coaches.json");
      if (!response.ok) throw new Error(`the coach list returned ${response.status}`);
      data = await response.json();

      const states = [...new Set(data.coaches.map((c) => c.state))].sort();
      const select = $("state");
      for (const state of states) {
        const option = document.createElement("option");
        option.value = state;
        option.textContent = state;
        select.appendChild(option);
      }
    } catch (error) {
      setStatus(`Could not load the coach list: ${error.message}`, "error");
      $("submit-button").disabled = true;
    }
  }

  function renderAssessment(result) {
    $("assessment-heading").textContent = "Your honest starting range";
    $("assessment-band").textContent = result.band;

    const why = document.createElement("ul");
    why.className = "why";
    for (const reason of result.reasons) {
      const item = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = reason.label;
      const weight = document.createElement("span");
      weight.className = "weight";
      weight.textContent = ` ${reason.points} of ${reason.of}`;
      item.append(label, weight);
      why.appendChild(item);
    }
    const total = document.createElement("li");
    total.textContent = `Total: ${result.score} of ${result.maxScore}`;
    why.appendChild(total);

    const cannot = document.createElement("p");
    cannot.textContent =
      "What this cannot see: " + result.cannotSee.join("; ") + ".";

    const container = $("assessment-why");
    container.replaceChildren(why, cannot);

    $("assessment-caveat").textContent =
      "This is a starting range, not a verdict, and it is built from three " +
      "answers you gave about yourself. A coach who watches you play will know " +
      "more in ten minutes than this page can. Use it to decide where to write " +
      "first, not whether to keep playing.";
    $("assessment").hidden = false;
  }

  function renderCoaches(result, state) {
    const matches = data.coaches
      .filter((c) => result.divisions.includes(c.division))
      .filter((c) => (state ? c.state === state : true))
      .sort((a, b) => a.school.localeCompare(b.school));

    $("coaches-heading").textContent =
      matches.length === 0
        ? "No coaches in this set match that combination"
        : `${matches.length} coaches at ${result.divisions.join(" and ")}`;

    $("coaches-provenance").textContent =
      `Synthetic sample set of ${data.coaches.length} coaches, collected ` +
      `${data.collected_on}. These are invented names at invented schools, on ` +
      `example.edu addresses, so nothing here reaches a real person. The real ` +
      `database this product runs on is not published.`;

    const list = $("coach-list");
    list.replaceChildren();

    if (matches.length === 0) {
      const item = document.createElement("li");
      item.textContent = state
        ? `Nothing at ${result.divisions.join(" or ")} in ${state}. Try "Anywhere".`
        : "Nothing matched. That is a gap in the sample set, not in you.";
      list.appendChild(item);
    }

    for (const coach of matches) {
      const item = document.createElement("li");

      const name = document.createElement("span");
      name.className = "coach-name";
      name.textContent = `${coach.first_name} ${coach.last_name}`;

      const meta = document.createElement("span");
      meta.className = "coach-meta";
      meta.textContent = `${coach.school} · ${coach.division} · ${coach.conference} · ${coach.state}`;

      const email = document.createElement("span");
      email.className = "coach-email";
      email.textContent = coach.email;

      item.append(name, meta, email);
      list.appendChild(item);
    }
    $("coaches").hidden = false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const result = assess({
      clubLevel: $("club-level").value,
      starter: $("starter").value,
      contact: $("contact").value,
    });

    if (!result.ok) {
      $("assessment").hidden = true;
      $("coaches").hidden = true;
      setStatus(result.message, "error");
      return;
    }

    setStatus("");
    renderAssessment(result);
    renderCoaches(result, $("state").value);
  });

  loadCoaches();
})();
