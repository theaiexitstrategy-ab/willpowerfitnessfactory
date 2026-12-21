/* © 2026 GoElev8.ai | Aaron Bryant. All rights reserved. Unauthorized use prohibited. */
/* ═══════════════════════════════════════════════════════════════════
   WILLPOWER FUEL — OFFICIAL WEIGH-IN DATES

   Official weigh-ins are on the 1st of every month, St. Louis time
   (America/Chicago), whatever time zone the visitor's phone is in.
   On the 1st itself, today's weigh-in is the first date listed.

   Markup: <ul data-weighins="3" data-ny-note="…"></ul>
   Each date renders as "Fri, Jan 1, 2027"; Jan 1 gets the ny-note.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var TZ = 'America/Chicago';

  // Today's calendar date in St. Louis: { y, m (1–12), d }.
  function chicagoToday(now) {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(now);
    var get = function (t) {
      for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return +parts[i].value;
      return NaN;
    };
    return { y: get('year'), m: get('month'), d: get('day') };
  }

  // The next n official weigh-ins, today included when today is the 1st.
  // → [{ y, m, label: "Fri, Jan 1, 2027", newYear: bool, today: bool }]
  function nextWeighins(n, now) {
    var t = chicagoToday(now || new Date());
    var y = t.y, m = t.m;
    if (t.d !== 1) { m += 1; if (m > 12) { m = 1; y += 1; } }
    var fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    });
    var out = [];
    for (var i = 0; i < n; i++) {
      // Noon UTC on the 1st: a calendar date, so its weekday is the same everywhere.
      var at = new Date(Date.UTC(y, m - 1, 1, 12));
      out.push({ y: y, m: m, label: fmt.format(at), newYear: m === 1, today: i === 0 && t.d === 1 });
      m += 1; if (m > 12) { m = 1; y += 1; }
    }
    return out;
  }

  function render() {
    var lists = document.querySelectorAll('[data-weighins]');
    for (var i = 0; i < lists.length; i++) {
      var ul = lists[i];
      var dates = nextWeighins(+ul.getAttribute('data-weighins') || 3);
      var note = ul.getAttribute('data-ny-note') || '';
      ul.textContent = '';
      for (var j = 0; j < dates.length; j++) {
        var li = document.createElement('li');
        var date = document.createElement('span');
        date.className = 'wi-date';
        date.textContent = dates[j].label;
        li.appendChild(date);
        var extra = [];
        if (dates[j].today) extra.push('today');
        if (dates[j].newYear && note) extra.push(note);
        if (extra.length) {
          var small = document.createElement('span');
          small.className = 'wi-note';
          small.textContent = '(' + extra.join('. ') + ')';
          li.appendChild(document.createTextNode(' '));
          li.appendChild(small);
        }
        ul.appendChild(li);
      }
    }
  }

  window.WPFF_nextWeighins = nextWeighins;
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
