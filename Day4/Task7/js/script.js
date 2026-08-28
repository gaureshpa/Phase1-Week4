const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const preview = document.getElementById("preview");

const views = [];

function renderPreview() {
    preview.textContent = `Your name is ${state.name} amd your email is: ${state.email}`;
}

const state = new Proxy(
    {
        name: "",
        email: ""
    },

    {
        get(target, property) {
            return target[property];
        },

        set(target, property, value) {
            target[property] = value;

            views.forEach(view => view());
            return true;
        },

        deleteProperty(target, property) {
            delete target[property];
            views.forEach(view => view());
            return true;
        }
    }
);

views.push(renderPreview);

nameInput.addEventListener("input", event => {
    state.name = event.target.value;
});

emailInput.addEventListener("input", event => {
    state.email = event.target.value;
})

renderPreview();
