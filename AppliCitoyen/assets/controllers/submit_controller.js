import { Controller } from '@hotwired/stimulus';

export default class extends Controller {

    static targets = ['button'];

    connect() {
        this.submitting = false;
        this.originalText = this.buttonTarget.textContent;
    }

    submit(event) {

        if (this.submitting) {
            event.preventDefault();
            return;
        }

        this.submitting = true;

        this.buttonTarget.disabled = true;
        this.buttonTarget.textContent = 'Envoi en cours...';

        this.element.setAttribute('aria-busy', 'true');
    }

    reset() {

        this.submitting = false;

        this.buttonTarget.disabled = false;
        this.buttonTarget.textContent = this.originalText;

        this.element.removeAttribute('aria-busy');
    }
}