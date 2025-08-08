// Toggle Mobile Menu
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

// Event listener for clicking the menu icon
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x'); // Toggles the 'x' icon
    navbar.classList.toggle('active'); // Toggles the 'active' class for showing/hiding the navbar
};

// Remove menu when scrolling (closes mobile menu if open)
window.onscroll = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

    // Optional: Highlight active section in navbar on scroll
    // This part requires more advanced logic to determine current section in view
    // For simplicity, it's omitted here but can be added if needed.
};

// Typing Text Animation for the Home Section
// Initializes Typed.js on the element with class 'multiple-text'
const typed = new Typed('.multiple-text', {
    strings: ['Information Technology Management Graduate', 'Web Developer Enthusiast',], // Array of strings to type
    typeSpeed: 50, // Speed of typing
    backSpeed: 80, // Speed of deleting
    backDelay: 1200, // Delay before starting to delete
    loop: true // Loop the animation indefinitely
});

// Toggle 'Read More' content in the About Section
const readMoreBtn = document.getElementById('read-more-btn');
const moreInfoContent = document.getElementById('more-info-content');

// Event listener for clicking the 'Read More' button
readMoreBtn.onclick = () => {
    // Check if the content is currently hidden
    if (moreInfoContent.classList.contains('more-info-hidden')) {
        // Show the content
        moreInfoContent.classList.remove('more-info-hidden');
        moreInfoContent.classList.add('more-info-visible');
        readMoreBtn.textContent = "Read Less"; // Change button text
    } else {
        // Hide the content
        moreInfoContent.classList.remove('more-info-visible');
        moreInfoContent.classList.add('more-info-hidden');
        readMoreBtn.textContent = "Read More"; // Change button text back
    }
};

// Smooth scrolling for navigation links (optional, as scroll-behavior: smooth is in CSS)
// This JavaScript adds a fallback for older browsers or if CSS smooth-scroll is not desired.
document.querySelectorAll('.navbar a, .header .top-btn a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Only prevent default if it's an internal link (starts with #)
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Scroll to the target element with smooth behavior
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});
