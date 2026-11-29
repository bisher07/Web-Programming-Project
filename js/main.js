/* CIVILIZATIONS SLIDER */
const slider = document.getElementById("slider");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const sliderSection = document.getElementById("civilizations");

// Only run the slider code on pages that HAVE a slider (the home page).
// On other pages getElementById returns null, and using null would crash the script.
if (slider) {
  // How far one click moves: one card (300px) + the gap (24px)
  const step = 324;

  // Next button: glide the row to the right
  nextBtn.addEventListener("click", function () {
    slider.scrollBy({ left: step, behavior: "smooth" });
  });

  // Previous button: glide the row to the left
  prevBtn.addEventListener("click", function () {
    slider.scrollBy({ left: -step, behavior: "smooth" });
  });

  /* Automatic slow sliding */
  let direction = 1;     // 1 = move right, -1 = move left
  let paused = false;    // true while the mouse is over the section

  function autoSlide() {
    if (paused) {
      return; // do nothing while paused
    }

    // Move the row 1 pixel
    slider.scrollLeft = slider.scrollLeft + direction;

    // The furthest the row can scroll
    const end = slider.scrollWidth - slider.clientWidth;

    // At the end, turn around. At the start, go forward again
    if (slider.scrollLeft >= end - 1) {
      direction = -1;
    }
    if (slider.scrollLeft <= 0) {
      direction = 1;
    }
  }

  // Run autoSlide every 30 milliseconds (about 33 pixels per second)
  setInterval(autoSlide, 30);

  // Pause while the mouse is over the slider, so people can read and click
  sliderSection.addEventListener("mouseenter", function () {
    paused = true;
  });

  sliderSection.addEventListener("mouseleave", function () {
    paused = false;
  });
}

/* CIVILIZATIONS MAP */
// All the pins on the page
const pins = document.querySelectorAll(".pin");
const mapImg = document.getElementById("mapImg");
const mapName = document.getElementById("mapName");
const mapDate = document.getElementById("mapDate");
const mapText = document.getElementById("mapText");

// Give EVERY pin the same click function
pins.forEach((pin) => {
  pin.addEventListener("click", () => {
    // Copy this pin's data-... attributes into the card
    mapImg.src = pin.dataset.img;
    mapImg.alt = pin.dataset.alt;
    mapName.textContent = pin.dataset.name;
    mapDate.textContent = pin.dataset.date;
    mapText.textContent = pin.dataset.text;

    // Only the clicked pin should be highlighted
    pins.forEach((otherPin) => {
      otherPin.classList.remove("active");
    });
    pin.classList.add("active");
  });
});

/* TIMELINE FILTERS */
// All the filter buttons and all the events on the page
const filters = document.querySelectorAll(".filter");
const events = document.querySelectorAll(".event");

// Give EVERY filter button the same click function
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    // Which era this button shows ("all", "ancient", "medieval"...)
    const era = filter.dataset.era;

    // Check every event: show it if it matches, hide it if not
    events.forEach((item) => {
      if (era === "all" || item.dataset.era === era) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }
    });

    // Only the clicked button should be highlighted
    filters.forEach((otherFilter) => {
      otherFilter.classList.remove("active");
    });
    filter.classList.add("active");

    // Events that just appeared may already be on screen: reveal them
    revealEvents();
  });
});

/* TIMELINE: FADE IN ON SCROLL */
// Add .show to every event whose top has come up into the screen
function revealEvents() {
  events.forEach((item) => {
    // How far the top of the event is from the top of the screen (in px)
    const top = item.getBoundingClientRect().top;

    // window.innerHeight = the height of the screen.
    // "- 80" = wait until the event is 80px inside the screen
    if (top < window.innerHeight - 80) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealEvents);

// Check once when the page loads (for the events already on screen)
revealEvents();

/* TIMELINE: READ MORE */
const moreBtns = document.querySelectorAll(".event__btn");

moreBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // closest() goes UP from the button to the <li class="event"> around it
    const item = btn.closest(".event");

    // Open it, or close it if it is already open
    item.classList.toggle("open");

    // Is it open now? (true or false)
    const isOpen = item.classList.contains("open");

    // Tell screen readers, and change the button text
    btn.setAttribute("aria-expanded", isOpen);
    if (isOpen) {
      btn.textContent = "Close";
    } else {
      btn.textContent = "Read more";
    }
  });
});

/* FIGURES LIGHTBOX */
const lightbox = document.getElementById("lightbox");

// Only run on the page that HAS a lightbox (like the slider check)
if (lightbox) {
  const photos = document.querySelectorAll(".person__photo");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  // The number of the portrait that is open now (0 = the first one)
  let current = 0;

  // Put portrait number "index" into the lightbox
  function showPhoto(index) {
    const img = photos[index].querySelector("img"); // the <img> inside that button
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;                // the alt text doubles as the caption
    current = index;                                // remember which one is open
  }

  function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add("open");
    lbClose.focus();  // move the keyboard focus into the lightbox
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    photos[current].focus();  // give the focus back to the portrait we came from
  }

  function nextPhoto() {
    let index = current + 1;
    if (index >= photos.length) {
      index = 0;  // after the last one, go back to the first
    }
    showPhoto(index);
  }

  function prevPhoto() {
    let index = current - 1;
    if (index < 0) {
      index = photos.length - 1;  // before the first one, go to the last
    }
    showPhoto(index);
  }

  // Click a portrait: open the lightbox with THAT portrait.
  // forEach also gives us each item's position in the list (index).
  photos.forEach((photo, index) => {
    photo.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbNext.addEventListener("click", nextPhoto);
  lbPrev.addEventListener("click", prevPhoto);

  // Click the dark background (not the photo or a button): close
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard: Esc closes, the arrow keys move left and right
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) {
      return;  // lightbox closed: ignore the keys
    }
    if (e.key === "Escape") {
      closeLightbox();
    }
    if (e.key === "ArrowRight") {
      nextPhoto();
    }
    if (e.key === "ArrowLeft") {
      prevPhoto();
    }
  });
}

/* BACK-TO-TOP BUTTON */
const toTop = document.getElementById("toTop");

// Every time the page scrolls, check how far down we are
window.addEventListener("scroll", function () {
  if (window.scrollY > 600) {
    toTop.classList.add("show");     // show the button
  } else {
    toTop.classList.remove("show");  // hide it again near the top
  }
});

// Click: glide back to the top of the page
toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* FOOTER YEAR */
// Write the current year into <span id="year">
document.getElementById("year").textContent = new Date().getFullYear();
/* MOBILE MENU */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Click the hamburger: open the menu, or close it if it's already open
menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");
  menuBtn.classList.toggle("open");

  // Tell screen readers whether the menu is open (true or false)
  menuBtn.setAttribute("aria-expanded", nav.classList.contains("open"));
});
