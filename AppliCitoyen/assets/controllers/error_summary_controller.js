import { Controller } from '@hotwired/stimulus';

export default class extends Controller {

    // Place automatiquement le focus sur le résumé des erreurs
    connect() {
        this.element.focus();
    }

    // Place le focus sur le champ contenant une erreur
    focusField(event) {
        event.preventDefault();

        const id = event.currentTarget.getAttribute('href').substring(1);
        const field = document.getElementById(id);

        if (field) {
            field.focus();
        }
    }
}