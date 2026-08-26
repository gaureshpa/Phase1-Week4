import { FormValidator } from "../js/components/formValidator.js";

describe("FormValidator", () => {
    let form;
    let validator;

    beforeEach(() => {
        document.body.innerHTML = `
            <form class="contact-form">

                <div class="input-group">
                    <input
                        type="text"
                        name="name"
                        id="name"
                    />
                    <label for="name">Full Name</label>
                </div>

                <div class="input-group">
                    <input
                        type="email"
                        name="email"
                        id="email"
                    />
                    <label for="email">Email Address</label>
                </div>

                <div class="input-group">
                    <input
                        type="text"
                        name="subject"
                        id="subject"
                    />
                    <label for="subject">Subject</label>
                </div>

                <div class="input-group">
                    <select name="department" id="department">
                        <option value="" selected disabled></option>
                        <option value="general">General Enquiry</option>
                        <option value="ticket">Ticket Support</option>
                    </select>
                    <label for="department">Department</label>
                </div>

                <div class="input-group">
                    <textarea
                        name="message"
                        id="message"
                    ></textarea>
                    <label for="message">Message</label>
                </div>

                <button class="submit-btn">
                    Send Message
                </button>

            </form>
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
    });
});
