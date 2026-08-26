const eslint = require("@eslint/js");
const jest = require("eslint-plugin-jest");
const globals = require("globals");

module.exports = [
    eslint.configs.recommended,

    {
        files: ["**/*.js"],
        languageOptions: {
            globals: {
                ...globals.node,
            },
        },
    },

    {
        files: ["**/*.test.js", "**/*.spec.js"],
        plugins: {
            jest,
        },
        languageOptions: {
            globals: {
                ...globals.node,
                ...jest.environments.globals.globals,
            },
        },
        rules: {
            ...jest.configs["flat/recommended"].rules,
        },
    },
];
