/* =========================================================
   MOBILE MENU
   JavaScript's only job: add or remove the class "menu-open"
   on <body>. All the visual changes live in css/style.css.
   ========================================================= */

const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-nav');

// Open or close the menu
function setMenu(isOpen) {
  document.body.classList.toggle('menu-open', isOpen);
  menuButton.setAttribute('aria-expanded', isOpen);
  menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

// 1. Tapping the button switches between open and closed
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

// 2. Tapping a link closes the menu (the page scrolls to that section)
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// 3. Pressing the Escape key closes the menu
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// 4. If the screen gets wide (desktop), reset the menu
window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});


/* =========================================================
   TRY IT: CHANGE ONE TOKEN
   Each swatch button sets --color-accent on the <html>
   element. Because every button, link and highlight uses
   var(--color-accent), the whole page updates at once.
   ========================================================= */

const swatches = document.querySelectorAll('.swatch');
const tokenValue = document.querySelector('#token-value');

swatches.forEach((swatch) => {
  swatch.addEventListener('click', () => {
    const color = swatch.dataset.color;            // e.g. "--purple"

    // The one line that changes the whole page:
    document.documentElement.style.setProperty('--color-accent', `var(${color})`);

    // Update the code readout and the selected button
    tokenValue.textContent = color;
    swatches.forEach((s) => s.setAttribute('aria-pressed', s === swatch));
  });
});


/* =========================================================
   PLAY WHEN SEEN
   The cursor and the giant word play for a few seconds, then
   stop. CSS keeps them paused until they get the class
   "in-view", so they play when someone sees them.
   ========================================================= */

const playWhenSeen = document.querySelectorAll('.code-cursor, .footer__wordmark');

const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');   // CSS starts its animation
      watcher.unobserve(entry.target);         // play once
    }
  });
}, { threshold: 0.5 });                        // half of it on screen

playWhenSeen.forEach((element) => watcher.observe(element));

// AI USE: JavaScript from CSS Playground site explained line by line by ChatGPT, November 2026
// Prompt: Explain each line of JavaScript code line by line so I understand what it does.
// What I did: Summarize my understanding as follows -- There are two main parts to this code. First the observer that controls when the animation starts and then how the animation progresses.

document.querySelectorAll('.stat-num[data-target]').forEach(function (el) { // Find all statistic elements with a target value and process each one individually.
  var io = new IntersectionObserver(function (entries) {  // Create an observer to detect when the statistic enters the browser viewport.
    entries.forEach(function (e) {  // Check each observation entry to determine whether the element is visible.
      if (!e.isIntersecting) return;  // Exit the callback if the statistic has not entered the viewport.
      io.disconnect();  // Stop observing once the statistic becomes visible so the animation only runs once.
      var target = parseFloat(el.dataset.target) || 0;  // Retrieve the target number from the data-target attribute, defaulting to zero if invalid.
      var suffix = el.dataset.suffix || '';  // Retrieve an optional suffix to append to the animated number.
      var t0 = null;  // Initialize the animation start time; it will be set on the first animation frame.
      requestAnimationFrame(function step(ts) {  // Start the counter animation using requestAnimationFrame for smooth browser rendering.
        if (!t0) t0 = ts;  // Set the animation start time using the timestamp from the first animation frame.
        var p = Math.min((ts - t0) / 1400, 1);          // Calculate animation progress over 1.4 seconds, capped at 1 (100%).
        el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target) + suffix;  // Calculate the eased animation value, round it to a whole number, and update the displayed text with its suffix.
        if (p < 1) requestAnimationFrame(step);  // Request another animation frame until the counter reaches its target value.
      });
    });  
  }, { threshold: 0.5 });  // Trigger the observer callback when at least 50% of the element is visible.
  io.observe(el);
});  // Begin observing the current statistic element.

// Pause button for hero video
// AI USE: Don't know enough JS to write code for a pause button so asked ChatGPT.
const heroVideo = document.querySelector(".hero__media");
const heroToggle = document.querySelector(".hero-video-toggle");

if (heroVideo && heroToggle) {
  heroToggle.addEventListener("click", function () {
    if (heroVideo.paused) {
      heroVideo.play();
      heroToggle.textContent = "Pause background video";
    } else {
      heroVideo.pause();
      heroToggle.textContent = "Play background video";
    }
  });
}

// Video expand JS from Dr. G's example code
// The JavaScript wasn't working as written, but I noticed it had script which I thought was for inline JS and when I deleted that, it worked
 // Video expand JS from Dr. G's example code
// Only runs on pages that have the video popup
const popOpen = document.querySelector(".video-pop-open");
const pop = document.querySelector(".video-pop");

if (popOpen && pop) {
  const popClip = pop.querySelector("video");

  popOpen.addEventListener("click", function () {
    pop.showModal();
    popClip.play();
  });

  pop.querySelector(".video-pop-close").addEventListener("click", function () {
    pop.close();
  });

  // A click on the dark area around the video closes it too
  pop.addEventListener("click", function (event) {
    if (event.target === pop) {
      pop.close();
    }
  });

  pop.addEventListener("close", function () {
    popClip.pause();
  });
}