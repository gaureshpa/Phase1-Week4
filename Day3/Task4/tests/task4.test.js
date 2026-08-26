/**
 * @jest-environment jsdom
 */

const { initDarkMode } = require("../src/darkMode");
const weatherApi = require("../src/weatherApi");

jest.mock("../src/weatherApi", () => {
    const actual = jest.requireActual("../src/weatherApi");

    return {
        ...actual,
        getWeather: jest.fn(actual.getWeather)
    };
});

describe("Module Mocking & Setup/Teardown", () => {
    beforeEach(() => {
        document.body.innerHTML=`<div id="app"></div>`;
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe("localStorage", () => {
        test("reads dark mode preference on init", () => {
            const getItemSpy = jest
                .spyOn(Storage.prototype, "getItem")
                .mockReturnValue("true");
            const result = initDarkMode();

            expect(getItemSpy).toHaveBeenCalledWith("darkMode");
            expect(result).toBe("true");
            expect(document.body.classList.contains("dark")).toBe(true);
        });
    });

    describe("weatherApi", () => {
        test("calls weather API with correct URL", async () => {
            global.fetch = jest.fn().mockResolvedValue({
                json: jest.fn().mockResolvedValue({
                    temperature: 25
                })
            });

            const result = await weatherApi.getWeather("Panjim");

            expect(fetch).toHaveBeenCalledWith("https://api.openweather.com/weather?city=Panjim");
            expect(result).toEqual({
                temperature: 25
            });
        });
    });
});
