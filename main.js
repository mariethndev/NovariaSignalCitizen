/* Mise en place du display/hide pour le bouton menu burger*/

const burgerBttn = document.querySelector(".burger-btn");
const isOpen = burgerBttn.getAttribute('aria-expanded') === 'true';
const navMobile = document.querySelector('.nav-mobile')

burgerBttn.addEventListener('click', (e) => {
    const isOpen = burgerBttn.getAttribute('aria-expanded') === 'true';
    burgerBttn.setAttribute("aria-expanded", String(!isOpen));
    navMobile.style.display = isOpen ? "none" : "flex";
})

