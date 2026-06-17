document.addEventListener('DOMContentLoaded', function () {
  setYear();
  setupNav();
  setupReveal();
  setupSurprise();
  setupFoodFilters();
  setupPlanner();
});

function setYear() {
  var yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

function setupNav() {
  var btn = document.querySelector('[data-testid="hamburger-btn"]');
  var menu = document.querySelector('[data-testid="mobile-menu"]');
  if (!btn || !menu) return;

  btn.addEventListener('click', function () {
    var isOpen = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  var links = menu.querySelectorAll('a');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupReveal() {
  var elements = document.querySelectorAll('.fade-up');
  if (elements.length === 0) return;

  setTimeout(function () {
    elements.forEach(function (el) {
      el.classList.add('in');
    });
  }, 100);
}

var SURPRISE_PLACES = [
  {
    name: "The Guildford Hotel Rooftop",
    area: "Guildford",
    desc: "A heritage-pub rooftop with sweeping Swan Valley views and a killer Sunday session.",
    img: "assets/img/guildford-rooftop.jpg"
  },
  {
    name: "Bold Park Bushland Walk",
    area: "City Beach",
    desc: "Wild coastal heath with the Reabold Hill lookout : Perth's quiet secret.",
    img: "assets/img/bold-park.jpg"
  },
  {
    name: "Jacob's Ladder at Sunset",
    area: "West Perth",
    desc: "242 steep steps with the best city-to-river panorama in town.",
    img: "assets/img/jacobs-ladder.jpg"
  },
  {
    name: "Toastface Grillah",
    area: "CBD Laneway",
    desc: "Tiny laneway hatch serving Perth's most over-the-top toasties.",
    img: "assets/img/toastface-grillah.jpg"
  },
  {
    name: "Claisebrook Cove",
    area: "East Perth",
    desc: "Quiet riverside pocket lined with sculptures, cafes and reflective water.",
    img: "assets/img/cottesloe-beach.jpg"
  },
  {
    name: "Wines of While",
    area: "Northbridge",
    desc: "Sam Winfield's intimate natural-wine bar : a true local favourite.",
    img: "assets/img/wines-of-while.jpg"
  },
  {
    name: "Lesmurdie Falls",
    area: "Mundy Regional Park",
    desc: "A 40m waterfall in the Perth Hills : best after winter rain.",
    img: "assets/img/lesmurdie-falls.jpg"
  },
  {
    name: "Indiana Tea House",
    area: "Cottesloe",
    desc: "Edwardian-style pavilion right on the sand : sunset cocktails essential.",
    img: "assets/img/cottesloe-beach.jpg"
  }
];

function setupSurprise() {
  var trigger = document.querySelector('[data-testid="surprise-btn"]');
  var overlay = document.querySelector('[data-testid="surprise-modal"]');
  if (!trigger || !overlay) return;

  var imgEl = overlay.querySelector('[data-testid="surprise-img"]');
  var nameEl = overlay.querySelector('[data-testid="surprise-name"]');
  var areaEl = overlay.querySelector('[data-testid="surprise-area"]');
  var descEl = overlay.querySelector('[data-testid="surprise-desc"]');
  var closeBtn = overlay.querySelector('[data-testid="surprise-close-btn"]');
  var againBtn = overlay.querySelector('[data-testid="surprise-again-btn"]');

  function showRandomPlace() {
    var index = Math.floor(Math.random() * SURPRISE_PLACES.length);
    var place = SURPRISE_PLACES[index];

    if (imgEl) {
      imgEl.style.backgroundImage = 'url("' + place.img + '")';
    }
    if (nameEl) nameEl.textContent = place.name;
    if (areaEl) areaEl.textContent = place.area;
    if (descEl) descEl.textContent = place.desc;

    overlay.classList.add('open');
  }

  function closeModal() {
    overlay.classList.remove('open');
  }

  trigger.addEventListener('click', showRandomPlace);

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  if (againBtn) {
    againBtn.addEventListener('click', showRandomPlace);
  }

  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeModal();
    }
  });
}

function setupFoodFilters() {
  var grid = document.querySelector('[data-testid="food-grid"]');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.food-card'));
  var filterBtns = document.querySelectorAll('[data-testid^="filter-btn-"]');
  var searchInput = document.querySelector('[data-testid="food-search-input"]');
  var noResults = document.querySelector('[data-testid="food-no-results"]');

  var currentFilter = 'all';
  var currentQuery = '';

  function applyFilters() {
    var visibleCount = 0;

    cards.forEach(function (card) {
      var cat = (card.dataset.category || '').toLowerCase();
      var text = card.innerText.toLowerCase();
      var matchCat = currentFilter === 'all' || cat === currentFilter;
      var matchQuery = currentQuery === '' || text.indexOf(currentQuery) !== -1;
      var show = matchCat && matchQuery;

      card.style.display = show ? '' : 'none';
      if (show) {
        visibleCount++;
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      var value = btn.getAttribute('data-filter');
      currentFilter = value ? value : 'all';
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      currentQuery = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }
}

var PLAN_DATA = {
  "North Perth": {
    morning: {
      name: "Mary Street Bakery",
      desc: "Famous house-fried doughnuts and a flat white to start the day."
    },
    midmorning: {
      name: "Hyde Park Stroll",
      desc: "Loop the two lakes under century-old Moreton Bay figs."
    },
    lunch: {
      name: "Sayers Sister, Highgate",
      desc: "Cult brunch spot : order the eggs benedict with leg ham."
    },
    afternoon: {
      name: "Northbridge Galleries",
      desc: "Pop into PICA and a few William Street boutiques."
    },
    sunset: {
      name: "Wines of While",
      desc: "Tiny natural-wine bar with seasonal small plates."
    },
    dinner: {
      name: "Bivouac Canteen & Bar",
      desc: "Middle Eastern share plates with neon-and-pine warmth."
    }
  },
  "South Perth": {
    morning: {
      name: "Mends Street Coffee",
      desc: "Grab takeaway and walk the foreshore."
    },
    midmorning: {
      name: "South Perth Foreshore",
      desc: "Skyline views, swans, and bike paths."
    },
    lunch: {
      name: "Coode Street Cafe",
      desc: "Hidden riverside cafe with sunny lawn seating."
    },
    afternoon: {
      name: "Perth Zoo",
      desc: "Spot quokkas, numbats and the Australian Walkabout."
    },
    sunset: {
      name: "Point Walter Sandbar",
      desc: "Walk out into the river at low tide for the perfect golden hour."
    },
    dinner: {
      name: "Incontro, Mill Point",
      desc: "Italian fine dining with a Swan River view."
    }
  },
  "East Perth": {
    morning: {
      name: "Telegram Coffee Riverside",
      desc: "Stovetop espresso to start the day right."
    },
    midmorning: {
      name: "Claisebrook Cove",
      desc: "A meander past sculptures and reflective water."
    },
    lunch: {
      name: "Old Crow",
      desc: "Comforting modern Australian in a converted warehouse."
    },
    afternoon: {
      name: "WACA Museum",
      desc: "Cricket history and Perth's sporting heart."
    },
    sunset: {
      name: "Queens Gardens",
      desc: "Lily ponds, fountains and Peter Pan statue at golden hour."
    },
    dinner: {
      name: "Bistro Guillaume",
      desc: "Classic French bistro inside Crown Perth."
    }
  },
  "West Perth": {
    morning: {
      name: "Boucla Bakery, Subiaco",
      desc: "Mediterranean pastries and great coffee."
    },
    midmorning: {
      name: "Kings Park & DNA Tower",
      desc: "Climb the spiral tower for sweeping views."
    },
    lunch: {
      name: "Fraser's Kings Park",
      desc: "Modern Australian with the city as the backdrop."
    },
    afternoon: {
      name: "Jacob's Ladder",
      desc: "242 steps down to Mounts Bay Road : feel the burn."
    },
    sunset: {
      name: "Matilda Bay Foreshore",
      desc: "Sundowners on the lawn watching uni rowers."
    },
    dinner: {
      name: "Subiaco Hotel",
      desc: "Heritage pub dining with modern Aussie flair."
    }
  },
  "Fremantle": {
    morning: {
      name: "Moore & Moore Cafe",
      desc: "Courtyard coffee in a heritage West End building."
    },
    midmorning: {
      name: "Fremantle Markets",
      desc: "Weekend buzz of food, crafts and live music."
    },
    lunch: {
      name: "Bread in Common",
      desc: "Communal-table dining in a converted bakery."
    },
    afternoon: {
      name: "Round House & WA Maritime Museum",
      desc: "Perth's oldest building and convict tunnels."
    },
    sunset: {
      name: "Bathers Beach Sundowner",
      desc: "Walk down to the sand for a wine-bar sunset."
    },
    dinner: {
      name: "Strange Company",
      desc: "Craft cocktails and elevated bar food."
    }
  },
  "Cottesloe / Scarborough": {
    morning: {
      name: "Il Lido, Cottesloe",
      desc: "Italian breakfast right on the beachfront."
    },
    midmorning: {
      name: "Cottesloe Beach Swim",
      desc: "Calm aqua water and Norfolk pines."
    },
    lunch: {
      name: "The Sandbar, Scarborough",
      desc: "Beachfront seafood with toes-in-sand seating."
    },
    afternoon: {
      name: "Coastal Boardwalk Walk",
      desc: "Stroll the cliff path from North Cottesloe to Swanbourne."
    },
    sunset: {
      name: "Indiana Tea House",
      desc: "Sunset cocktails on the iconic Edwardian deck."
    },
    dinner: {
      name: "Sandtrax (Scarborough)",
      desc: "Pizza and ocean breeze right on the esplanade."
    }
  }
};

var TIME_SLOTS = [
  { key: "morning", time: "8:00 AM", label: "Morning" },
  { key: "midmorning", time: "10:30 AM", label: "Mid-morning" },
  { key: "lunch", time: "12:30 PM", label: "Lunch" },
  { key: "afternoon", time: "3:00 PM", label: "Afternoon" },
  { key: "sunset", time: "5:30 PM", label: "Sunset" },
  { key: "dinner", time: "7:30 PM", label: "Dinner" }
];

function setupPlanner() {
  var form = document.querySelector('[data-testid="planner-form"]');
  var out = document.querySelector('[data-testid="planner-output"]');
  if (!form || !out) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var formData = new FormData(form);
    var area = formData.get('area');
    var selectedSlots = formData.getAll('slot');

    if (!PLAN_DATA[area]) return;

    var slotsToUse = selectedSlots.length ? selectedSlots : TIME_SLOTS.map(function (s) {
      return s.key;
    });

    var lines = [];

    TIME_SLOTS.forEach(function (slot) {
      if (slotsToUse.indexOf(slot.key) !== -1) {
        var place = PLAN_DATA[area][slot.key];
        if (place) {
          lines.push(slot.label + ' (' + slot.time + '): ' + place.name + ' – ' + place.desc);
        }
      }
    });

    if (lines.length > 0) {
      out.innerHTML = '<h3>Your local-style day in ' + area + '</h3><p>' + lines.join('</p><p>') + '</p>';
    } else {
      out.textContent = 'Please select at least one time slot.';
    }
  });
}