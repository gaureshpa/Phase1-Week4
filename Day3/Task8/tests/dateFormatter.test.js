const {formatDate} = require("../js/dateFormatter.js");

describe("formatDate", () => {
    test("formats date as DD/MM/YYYY", () => {
        const date = new Date(2026, 0, 15);
        expect(formatDate(date, "DD/MM/YYYY")).toBe("15/01/2026");
    });

    test("formats date as YYYY-MM-DD", () => {
        const date = new Date(2026, 0, 15);
        expect(formatDate(date, "YYYY-MM-DD")).toBe("2026-01-15");
    });

    test("formats date as Month DD, YYYY", () => {
        const date = new Date(2026, 0, 15);
        expect(formatDate(date, "Month DD, YYYY")).toBe("January 15, 2026");
    });

    test("formats date as relative when 3 days ago", () => {
        const now = new Date(2026, 0, 15);
        const date = new Date(2026, 0, 12);

        expect(formatDate(date, "relative", now)).toBe("3 days ago");
    });

    test("formats a leap year date correctly", () => {
        const date = new Date(2024, 1, 29);
        expect(formatDate(date, "DD/MM/YYYY")).toBe("29/02/2024");
    });

    test("formats Dec 31 correctly", () => {
        const date = new Date(2026, 11, 31);
        expect(formatDate(date, "DD/MM/YYYY")).toBe("31/12/2026");
    });

    test("formats the first day of the year correctly", () => {
        const date = new Date(2026, 0, 1);
        expect(formatDate(date, "YYYY-MM-DD")).toBe("2026-01-01");
    });

    test("returns Invalid Date for invalid input", () => {
        expect(formatDate("67", "DD/MM/YYYY")).toBe("Invalid Date");
    });

    test("returns Invalid Date for an invalid Date object", () => {
        const date = new Date("invalid");
        expect(formatDate(date, "YYYY-MM-DD")).toBe("Invalid Date");
    });
})
