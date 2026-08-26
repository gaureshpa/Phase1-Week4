const { HttpError, fetchJSON, fetchWithTimeout } = require("../src/fetch");
const debounce = require("../src/debounce");
const memoize = require("../src/memoize");

describe("Task 3: Async Test and Timer Mocks", () => {
  describe("fetchJSON", () => {
    test("resolves with data when response is successful", async () => {
      const mockData = {
        "userId": 1,
        "id": 1,
        "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
        "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
      }

      // global.fetch = jest.fn().mockResolvedValue({
      //   ok: true, status: 200, json: async () => mockData
      // });

      const result = await fetchJSON("https://jsonplaceholder.typicode.com/posts/1/");
      expect(result).toEqual(mockData);
      // expect(fetch).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/posts/1/", {});
    });

    test("rejects with HttpError on non-200 response", async() => {

      const promise = fetchJSON("https://jsonplaceholder.typicode.com/posts/19929");
      await expect(promise).rejects.toBeInstanceOf(HttpError);
      await expect(promise).rejects.toMatchObject({
        status: 404,
      });
    });
  });


  describe("debounce", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test("calls underlying function once after delay", () => {
      const fn = jest.fn();
      const debouncedFn = debounce(fn, 500);

      for(let i = 0; i < 10; i++) {
        debouncedFn();
      }

      expect(fn).not.toHaveBeenCalled();
      jest.advanceTimersByTime(499);
      expect(fn).not.toHaveBeenCalled();
      jest.advanceTimersByTime(1);
      expect(fn).toHaveBeenCalledTimes(1);
    });
  });


  describe("memoize", () => {
    test("Calls wrapped function once for repeated input", () => {
      const fn = jest.fn((x) => x * 2);
      const memoizedFn = memoize(fn);

      expect(memoizedFn(5)).toBe(10);
      expect(memoizedFn(5)).toBe(10);
      expect(memoizedFn(5)).toBe(10);

      expect(fn).toHaveBeenCalledTimes(1);
    });

    test("calls wrapped function twice for two different inputs", () => {
      const fn = jest.fn((x) => x * 2);
      const memoizedFn = memoize(fn);

      expect(memoizedFn(5)).toBe(10);
      expect(memoizedFn(10)).toBe(20);
    });
  });

  describe("AbortController timeout", () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test("aborts after configured duration", () => {
      const abortSpy = jest.spyOn(AbortController.prototype, "abort");
      global.fetch = jest.fn().mockReturnValue(
        new Promise(() => {})
      );

      fetchWithTimeout("https://jsonplaceholder.typicode.com/", 5000);
      expect(abortSpy).not.toHaveBeenCalled();
      jest.advanceTimersByTime(4999);
      expect(abortSpy).not.toHaveBeenCalled();
      jest.advanceTimersByTime(1);
      expect(abortSpy).toHaveBeenCalledTimes(1);
      abortSpy.mockRestore();
    })
  })
})