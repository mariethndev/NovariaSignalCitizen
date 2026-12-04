/* Menu burger */

const burgerBtn = document.querySelector(".burger-btn");
const menu = document.querySelector("#menu-principal");

function setMenu(open) {
    burgerBtn.setAttribute("aria-expanded", open);
    burgerBtn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    burgerBtn.textContent = open ? "X" : "☰";
    menu.classList.toggle("open", open);
}

burgerBtn.addEventListener("click", () => {
    const isOpen = burgerBtn.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenu(false);
        burgerBtn.focus();
    }
});

/* FAQ depuis un JSON */

const faq = document.querySelector(".faq-container");

fetch("data/faq.json")
    .then((response) => {
        if (!response.ok) throw new Error("Erreur " + response.status);
        return response.json();
    })
    .then((questions) => {
        faq.querySelectorAll("details").forEach((d) => d.remove());

        questions.forEach((q) => {
            const details = document.createElement("details");
            const summary = document.createElement("summary");
            const reponse = document.createElement("p");

            summary.textContent = q.question;
            reponse.textContent = q.reponse;

            details.append(summary, reponse);
            faq.appendChild(details);
        });
    })
    .catch((erreur) => {
        console.error("FAQ non chargée :", erreur);
        faq.querySelectorAll("details").forEach((d) => d.remove());

        const message = document.createElement("p");
        message.className = "faq-erreur";
        message.textContent = "Les questions fréquentes sont indisponibles pour le moment.";
        faq.appendChild(message);
    });