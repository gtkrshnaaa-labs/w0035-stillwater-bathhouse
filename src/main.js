(function () {
  'use strict';
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
    document.querySelectorAll('.site-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
  window.Site = {
    storage: {
      get: function (key, fallback) {
        try {
          var raw = window.localStorage.getItem(key);
          return raw === null ? fallback : JSON.parse(raw);
        } catch (error) {
          return fallback;
        }
      },
      set: function (key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          return false;
        }
      }
    },
    toast: function (message) {
      var node = document.getElementById('site-toast');
      if (!node) return;
      node.textContent = message;
      node.classList.add('is-visible');
      window.clearTimeout(window.__siteToastTimer);
      window.__siteToastTimer = window.setTimeout(function () {
        node.classList.remove('is-visible');
      }, 2800);
    }
  };
})();

(function () {
  'use strict';

  // Session planner
  var planner = document.getElementById('planner-form');
  if (planner) {
    var ritualRadios = Array.from(planner.querySelectorAll('input[name="ritual"]'));
    var slotRadios = Array.from(planner.querySelectorAll('input[name="slot"]'));
    var dateSelect = document.getElementById('plan-date');
    var guestOutput = document.getElementById('guest-count');
    var guestDec = planner.querySelector('[data-guest-dec]');
    var guestInc = planner.querySelector('[data-guest-inc]');
    var extraBoxes = Array.from(planner.querySelectorAll('[data-extra]'));
    var summaryRitual = document.getElementById('summary-ritual');
    var summaryWhen = document.getElementById('summary-when');
    var summaryGuests = document.getElementById('summary-guests');
    var summaryExtras = document.getElementById('summary-extras');
    var summaryTotal = document.getElementById('summary-total');
    var planStatus = document.getElementById('plan-status');
    var planResult = document.getElementById('plan-result');
    var nameInput = document.getElementById('plan-name');
    var emailInput = document.getElementById('plan-email');
    var guests = 1;
    var MAX_GUESTS = 6;

    function selectedRitual() {
      var checked = ritualRadios.find(function (radio) { return radio.checked; });
      return checked || ritualRadios[0];
    }
    function selectedSlot() {
      var checked = slotRadios.find(function (radio) { return radio.checked; });
      return checked ? checked.value : slotRadios[0].value;
    }
    function selectedExtras() {
      return extraBoxes.filter(function (box) { return box.checked; }).map(function (box) {
        return { name: box.value, price: Number(box.dataset.price) };
      });
    }
    function updatePlanner() {
      var ritual = selectedRitual();
      var extras = selectedExtras();
      var extraTotal = extras.reduce(function (sum, item) { return sum + item.price; }, 0);
      var total = (Number(ritual.dataset.price) + extraTotal) * guests;
      guestOutput.textContent = String(guests);
      guestDec.disabled = guests <= 1;
      guestInc.disabled = guests >= MAX_GUESTS;
      summaryRitual.textContent = ritual.dataset.name;
      summaryWhen.textContent = dateSelect.value + ' / ' + selectedSlot();
      summaryGuests.textContent = guests + (guests === 1 ? ' guest' : ' guests');
      summaryExtras.textContent = extras.length ? extras.map(function (item) { return item.name; }).join(', ') : 'None';
      summaryTotal.textContent = '$' + total;
    }
    function renderPlanResult(plan) {
      planResult.hidden = false;
      planResult.innerHTML = '<div class="plan-result__inner"><p class="eyebrow eyebrow--copper">Places held / ' + plan.reference + '</p>' +
        '<h2>See you at the bathhouse, ' + plan.name + '.</h2>' +
        '<p>We are holding <strong>' + plan.guests + (plan.guests === 1 ? ' place' : ' places') + '</strong> for the <strong>' + plan.ritualName + '</strong> on <strong>' + plan.date + ' at ' + plan.slot + '</strong>.</p>' +
        '<p>Extras: ' + (plan.extras.length ? plan.extras.join(', ') : 'None') + '. Total: <strong>$' + plan.total + '</strong>. Arrival notes will go to ' + plan.email + '.</p></div>';
    }
    guestDec.addEventListener('click', function () { guests = Math.max(1, guests - 1); updatePlanner(); });
    guestInc.addEventListener('click', function () { guests = Math.min(MAX_GUESTS, guests + 1); updatePlanner(); });
    planner.addEventListener('change', updatePlanner);
    dateSelect.addEventListener('change', updatePlanner);
    planner.addEventListener('submit', function (event) {
      event.preventDefault();
      planStatus.classList.remove('is-error');
      if (!planner.checkValidity()) {
        planStatus.textContent = 'Please add your name and a valid email so we can send arrival notes.';
        planStatus.classList.add('is-error');
        planner.reportValidity();
        return;
      }
      var ritual = selectedRitual();
      var extras = selectedExtras();
      var extraTotal = extras.reduce(function (sum, item) { return sum + item.price; }, 0);
      var digest = 0;
      var combined = nameInput.value + emailInput.value + ritual.value + dateSelect.value;
      for (var i = 0; i < combined.length; i++) digest = (digest + combined.charCodeAt(i) * (i + 3)) % 9000;
      var plan = {
        reference: 'SW-2026-' + String(1000 + digest),
        ritual: ritual.value,
        ritualName: ritual.dataset.name,
        date: dateSelect.value,
        slot: selectedSlot(),
        guests: guests,
        extras: extras.map(function (item) { return item.name; }),
        total: (Number(ritual.dataset.price) + extraTotal) * guests,
        name: nameInput.value.trim(),
        email: emailInput.value.trim()
      };
      Site.storage.set('sw-booking', plan);
      renderPlanResult(plan);
      planStatus.textContent = 'Places held on this device for 24 hours. Arrival notes follow by email.';
      Site.toast('Places held: ' + plan.reference);
      planResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    // Preset from query string
    var params = new URLSearchParams(window.location.search);
    var preset = params.get('ritual');
    if (preset) {
      var match = ritualRadios.find(function (radio) { return radio.value === preset; });
      if (match) match.checked = true;
    }
    updatePlanner();
    var saved = Site.storage.get('sw-booking', null);
    if (saved && saved.reference) renderPlanResult(saved);
  }

  // FAQ accordion
  var faqButtons = Array.from(document.querySelectorAll('[data-faq]'));
  if (faqButtons.length) {
    faqButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var panel = document.getElementById(button.getAttribute('aria-controls'));
        var isOpen = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', String(!isOpen));
        panel.hidden = isOpen;
      });
    });
  }
})();
