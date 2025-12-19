
 const mainMenu = document.querySelector('.mainMenu');
 const closeMenu = document.querySelector('.closeMenu');
 const openMenu = document.querySelector('.openMenu');

 openMenu.addEventListener('click', openNav);
 closeMenu.addEventListener('click', closeNav);

 function openNav() {
     mainMenu.style.top = '0';
 }
 function closeNav() {
     mainMenu.style.top = '-100%';
}
// Select all elements with class 'animate'
const animatedElements = document.querySelectorAll('.animate');

// Function to check if element is in viewport
function checkViewport() {
    const triggerBottom = window.innerHeight * 0.85; // Trigger when element is 85% down the screen

    animatedElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;

        if(elementTop < triggerBottom) {
            el.classList.add('show');
        } else {
            el.classList.remove('show'); // Optional: remove when scrolling back up
        }
    });
}

// Run on scroll and on page load
window.addEventListener('scroll', checkViewport);
window.addEventListener('load', checkViewport);
