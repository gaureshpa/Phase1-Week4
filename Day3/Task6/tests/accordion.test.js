import { initAccordion } from "../js/components/accordion.js";

describe("Accordion", () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <section class="faq-section">

                <div class="faq-item">
                    <h3>
                        <button class="accordion-button">
                            How can I purchase Flamengo match tickets?
                        </button>
                    </h3>

                    <div class="accordion-answer" hidden>
                        Members can purchase match tickets.
                    </div>
                </div>

                <div class="faq-item">
                    <h3>
                        <button class="accordion-button">
                            What benefits do Flamengo members receive?
                        </button>
                    </h3>

                    <div class="accordion-answer" hidden>
                        Members receive exclusive benefits.
                    </div>
                </div>

            </section>
        `;

        initAccordion();
    });

    test("opens panel and set aria-expanded to true", () => {
        const button = document.querySelector(".accordion-button");
        const panel = document.querySelector(".accordion-answer");

        expect(button.getAttribute("aria-expanded")).toBe("false");
        expect(panel.hidden).toBe(true);

        button.click();

        expect(button.getAttribute("aria-expanded")).toBe("true");
        expect(panel.hidden).toBe(false);
    });

    test("closes other accordion panels", () => {
        const buttons = document.querySelectorAll(".accordion-button");
        const panels = document.querySelectorAll(".accordion-answer");

        buttons[0].click();
        buttons[1].click();

        expect(buttons[0].getAttribute("aria-expanded")).toBe("false");
        expect(buttons[1].getAttribute("aria-expanded")).toBe("true");
    });

    test("does nothing when there are no accordion buttons", () => {
        document.body.innerHTML = `
            <div class="faq-section"></div>
        `;

        expect(() => initAccordion()).not.toThrow();

        expect(document.querySelector(".faq-section").innerHTML).toBe("");
    });
})