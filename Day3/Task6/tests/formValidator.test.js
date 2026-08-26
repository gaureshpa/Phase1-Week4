import { FormValidator } from "../js/components/formValidator.js";
import { expect, jest } from "@jest/globals";

describe("FormValidator", () => {
    let form;
    let validator;

    beforeEach(() => {
        document.body.innerHTML = `
            <form class="contact-form">

                <div class="input-group">
                    <input type="text" id="name">
                </div>

                <div class="input-group">
                    <input type="email" id="email">
                </div>

                <div class="input-group">
                    <input type="text" id="subject">
                </div>

                <div class="input-group">
                    <select id="department">
                        <option value="">Select</option>
                        <option value="general">General</option>
                    </select>
                </div>

                <div class="input-group">
                    <textarea id="message"></textarea>
                </div>

                <button class="submit-btn">
                    Send Message
                </button>

            </form>

            <div id="success-toast" class="success-toast">
                Message sent successfully!
            </div>
        `;

        form = document.querySelector(".contact-form");
        validator = new FormValidator(form);
    });


    test("Shows errors when form is invalid", () => {
        const valid = validator.validate();
        expect(valid).toBe(false);
        
        const errors = form.querySelectorAll(".error");
        expect(errors).toHaveLength(5);

        expect(errors[0].textContent).toBe("Name must be at least 2 characters.");
        expect(errors[1].textContent).toBe("Email is required.");
        expect(errors[2].textContent).toBe("Subject is required.");
        expect(errors[3].textContent).toBe("Please select a department.");
        expect(errors[4].textContent).toBe("Message must be at least 20 characters.");

    });

    test("removes error messages when form becomes valid", () => {
        validator.validate();
        expect(form.querySelectorAll(".error")).toHaveLength(5);

        document.querySelector("#name").value = "Martin";
        document.querySelector("#email").value = "marin23@gamil.com";
        document.querySelector("#subject").value = "Ticket Enquiry";
        document.querySelector("#department").value = "general";
        document.querySelector("#message").value = "Hey I just wanted to ask if I can buy tickets through third party vendors on the street and if it would be legal";

        const valid = validator.validate();

        expect(valid).toBe(true);
        expect(form.querySelectorAll(".error")).toHaveLength(0);
    });

    test("does not submit when form is invalid", () => {
        const button = form.querySelector(".submit-btn");
        
        form.dispatchEvent(new Event("submit", {
            bubbles: true,
            cancelable: true
        }))

        expect(button.disabled).toBe(false);
        expect(button.textContent.trim()).toBe("Send Message");
        expect(form.querySelectorAll(".error").length).toBeGreaterThan(0);
    });

    test("submit valid form and shows success message", () => {
        jest.useFakeTimers();
        
        document.querySelector("#name").value = "Martin";
        document.querySelector("#email").value = "marin23@gamil.com";
        document.querySelector("#subject").value = "Ticket Enquiry";
        document.querySelector("#department").value = "general";
        document.querySelector("#message").value = "Hey I just wanted to ask if I can buy tickets through third party vendors on the street and if it would be legal";

        const button = form.querySelector(".submit-btn");
        form.dispatchEvent(new Event("submit", {
            bubbles: true,
            cancelable: true
        }));

        expect(button.disabled).toBe(true);
        expect(button.textContent.trim()).toBe("Sending...");

        jest.advanceTimersByTime(1500);

        expect(button.disabled).toBe(false);
        expect(button.textContent.trim()).toBe("Send Message");
        expect(form.querySelector("#name").value).toBe("");

        const toast = document.querySelector("#success-toast");
        expect(toast).not.toBeNull();
        expect(toast.classList.contains("show")).toBe(true);
    });

    test("removes success toast after 3 seconds", () => {
        jest.useFakeTimers();

        document.querySelector("#name").value = "Martin";
        document.querySelector("#email").value = "marin23@gamil.com";
        document.querySelector("#subject").value = "Ticket Enquiry";
        document.querySelector("#department").value = "general";
        document.querySelector("#message").value = "Hey I just wanted to ask if I can buy tickets through third party vendors on the street and if it would be legal";

        form.dispatchEvent(new Event("submit", {
            bubbles: true,
            cancelable: true
        }));

        jest.advanceTimersByTime(1500);
        const toast = document.querySelector("#success-toast");

        expect(toast).not.toBeNull();
        expect(toast.classList.contains("show")).toBe(true);

        jest.advanceTimersByTime(3000);
        expect(document.querySelector("#success-toast")).toBeNull();
    })

});
