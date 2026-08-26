const retry = require("../src/retry");

describe("retry", () => {
    test("first attempt fails and second attempt succeeds", async()=> {
        const mockFunction = jest.fn().mockImplementationOnce(() => {
            throw new Error("First attempt failed");
        })
        .mockImplementationOnce(() => {
            return "Success";
        });

        const result = await retry(mockFunction, 2);
        expect(result).toBe("Success");
        expect(mockFunction).toHaveBeenCalledTimes(2);
    });

    test("throws error when all attempts fail", async () => {
        const mockFunction = jest.fn().mockImplementation(() => {
            throw new Error("Everything failed");
        });

        await expect(
            retry(mockFunction, 3)
        ).rejects.toThrow("Everything failed");

        expect(mockFunction).toHaveBeenCalledTimes(3);
    });
});
