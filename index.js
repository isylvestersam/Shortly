const mobileNav = document.querySelector('.mobileNav');
const navCheck = document.querySelector('.navCheck');
const label = document.querySelector('.label');
const hamburger = document.querySelector('.hamburger');

let toggleOn = false
// Mobile Navbar
hamburger.addEventListener('click', e => {
    if (!toggleOn) slideIn()
    else if (toggleOn) slideOut()
})

function slideIn() {
    mobileNav.classList.add('flex')
    mobileNav.classList.remove('hidden');

    setTimeout(() => {
        mobileNav.classList.remove('-translate-x-full', 'opacity-0');
        mobileNav.classList.add('translate-x-0', 'opacity-100');
    }, 10);
    toggleOn = true;
}

function slideOut() {
    mobileNav.classList.remove('translate-x-0', 'opacity-100');
    mobileNav.classList.add('-translate-x-full', 'opacity-0');
    setTimeout(() => {
        mobileNav.classList.remove('flex');
        mobileNav.classList.add('hidden');
    }, 500);
    toggleOn = false;
}

document.addEventListener('click', e => {
    if (e.target.matches('.hamburger', '.mobieNav')) {
        return
    }
    else {
        slideOut()
    }
})

