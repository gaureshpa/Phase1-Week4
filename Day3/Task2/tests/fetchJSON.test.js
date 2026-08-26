const { fetchJSON, HttpError } = require("../src/fetchJSON");

describe("fetchJSON", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    test("success: returns JSON data", async()=> {
        const mockData = {
            id: 1,
            name: "Martin"
        };

        jest.spyOn(global, "fetch").mockResolvedValue({
            ok: true,
            json: jest.fn().mockResolvedValue(mockData)
        });

        const result = await fetchJSON("url");

        expect(result).toEqual({
            id: 1,
            name: "Martin"
        });
        expect(fetch).toHaveBeenCalledWith("url");
    });

    test("HTTP Error: throws HttpError when response is not ok", async() => {

        jest.spyOn(global, "fetch").mockResolvedValue({
            ok: false,
            status: 404
        });

        await expect(
            fetchJSON("url")
        ).rejects.toThrow(HttpError);

        await expect(
            fetchJSON("url")
        ).rejects.toThrow("HTTP error: 404");
    });

    test("network failure: throws whenfetch rejects", async()=> {

        jest.spyOn(global, "fetch").mockRejectedValue(new Error("Network Failure"));
        await expect(fetchJSON("url")).rejects.toThrow("Network Failure");
    });
});
