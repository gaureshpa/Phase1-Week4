export function initAccordion() {
    const accordionButtons = document.querySelectorAll(".accordion-button");

    if (!accordionButtons.length) {
        return;
    }

    accordionButtons.forEach((button) => {
        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const answer = item.querySelector(".accordion-answer");

            const isOpen = !answer.hidden;

            // Close all items
            document.querySelectorAll(".faq-item").forEach((faqItem) => {
                faqItem.classList.remove("active");
                faqItem.querySelector(".accordion-answer").hidden = true;
                faqItem.querySelector(".accordion-button").setAttribute("aria-expanded", "false");
            });

            // Open clicked item
            if (!isOpen) {
                item.classList.add("active");
                answer.hidden = false;
                button.setAttribute("aria-expanded", "true");
            }
        });
    });
}
