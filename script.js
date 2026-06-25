/* =========================================
   MOBILE MENU TOGGLE LOGIC
   This part controls how the navigation menu 
   opens and closes on mobile screens.
========================================= */

// Get the mobile menu button (the ☰ icon)
// We need this so we can detect when the user clicks it.
const menuBtn = document.getElementById("menu-btn");

// Get the container that holds all the nav links
// We'll be adding/removing a CSS class to show or hide this section.
const navLinks = document.getElementById("nav-links");

// When the user clicks the menu button...
menuBtn.addEventListener("click", () => {
    // Toggle a CSS class called "open"
    // If the class is there -> remove it (hide menu)
    // If the class is missing -> add it (show menu)
    // This is how the mobile menu opens and closes.
    navLinks.classList.toggle("open");
});


/* =========================================
   DARK MODE TOGGLE LOGIC
   This part turns the entire site into dark mode 
   by switching CSS variables/styles.
========================================= */

// Get the dark mode toggle button
// Clicking this will switch between light and dark themes.
const themeToggle = document.getElementById("theme-toggle");

// When the user clicks the toggle button...
themeToggle.addEventListener("click", () => {
    // Toggle a class called "dark" on the <body>
    // The CSS file checks if body has the "dark" class.
    // If yes -> it switches the colors to dark mode
    // If no -> it keeps light mode.
    document.body.classList.toggle("dark");
});
