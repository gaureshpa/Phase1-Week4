export class FormValidator {
    constructor(form) {
        this.form = form;

        form.addEventListener("submit", (e) => this.handleSubmit(e));
    }

    validate() {
        this.form.querySelectorAll(".error").forEach((el) => el.remove());

        const name = this.form.querySelector("#name");
        const email = this.form.querySelector("#email");
        const subject = this.form.querySelector("#subject");
        const department = this.form.querySelector("#department");
        const message = this.form.querySelector("#message");

        let valid = true;

        const showError = (field, text) => {
            const span = document.createElement("span");
            span.className = "error";
            span.textContent = text;

            field.parentElement.appendChild(span);

            valid = false;
        };

        if (name.value.trim().length < 2) {
            showError(name, "Name must be at least 2 characters.");
        }

        if (!email.value.trim()) {
            showError(email, "Email is required.");
        } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
            showError(email, "Enter a valid email.");
        }

        if (!subject.value.trim()) {
            showError(subject, "Subject is required.");
        }

        if (!department.value) {
            showError(department, "Please select a department.");
        }

        if (message.value.trim().length < 20) {
            showError(message, "Message must be at least 20 characters.");
        }

        return valid;
    }

    handleSubmit(e) {
        e.preventDefault();

        if (!this.validate()) {
            return;
        }

        const button = this.form.querySelector(".submit-btn");

        button.disabled = true;
        button.textContent = "Sending...";

        setTimeout(() => {
            this.form.reset();

            button.disabled = false;
            button.textContent = "Send Message";

            const toast = document.getElementById("success-toast");

            if (toast) {
                toast.classList.add("show");

                setTimeout(() => toast.remove(), 3000);
            }
        }, 1500);
    }
}
