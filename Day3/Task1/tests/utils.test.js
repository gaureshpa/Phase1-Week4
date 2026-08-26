const {
    chunk, zip, groupBy, pipe, compose, curry, partial
} = require("../src/utils");

// Chunk

describe("chunk", () => {
    test("happy path: divided array into chunks", () => {
        expect(chunk([1,2,3,4,5,6], 2)).toEqual([
            [1,2],
            [3,4],
            [5,6]
        ]);
    });

    test("edge case: empty array returns empty array", () => {
        expect(chunk([], 3)).toEqual([]);
        expect(chunk([1,2], 5)).toHaveLength(1);
    });

    test("error case: invalid size throws error", () => {
        expect(() => chunk([1,2,3], 0)).toThrow();
        expect(() => chunk([1,2,3], -1)).toThrow();
    });
});


//  Zip

describe("zip", () => {
    test("happy path: interleaves two arrays", () => {
        expect(zip(["A", "B", "C"], [1, 2, 3]))
        .toEqual(["A", 1, "B", 2, "C", 3]);
    });

    test("edge case: arrays of different length", () => {
        const result = zip([1, 2, 3], ["A"]);

        expect(result).toEqual([1, "A", 2, 3]);
        expect(result).toContain(1);
        expect(result).toContain("A");

        expect(zip([], [1,2])).toHaveLength(2);
    });

    test("error case: non-array arguements throw an error", () => {
        expect(() => zip("hello", [1, 2])).toThrow();
        expect(() => zip([1, 2], "hello")).toThrow();
    });
});


//  GroupBy

describe("groupBy", () => {
    test("happy path: groups object by property", () => {
        const students = [
            {name: "Martin", grade: "A"},
            {name: "Subash", grade: "B"},
            {name: "Priya", grade: "A"}
        ];

        expect(groupBy(students, student => student.grade)).toEqual({
            A: [
                {name: "Martin", grade: "A"},
                {name: "Priya", grade: "A"}
            ],
            B: [
                {name: "Subash", grade: "B"}
            ]
        });
    });

    test("edge case: empty array returns empty object", () => {
        const result = groupBy([], item => item);

        expect(groupBy([], item => item)).toEqual({});
        expect(groupBy([], item => item)).toBeTruthy();
        expect(result.missing).toBeFalsy();
    });

    test("error case: key function must be a function", () => {
        expect(() => groupBy([1, 2, 3], "grade")).toThrow();
    });
});


//  Pipe

describe("pipe", () => {
    test("happy path: execures functions from left to right", ()=> {
        const addTwo = x => x+2;
        const multiplyThree = x => x * 3;
        const divideByThree = x => x / 3;

        const result = pipe(addTwo, multiplyThree)(4);
        const divResult = pipe(divideByThree)(10);

        expect(result).toBe(18);
        expect(divResult).toBeCloseTo(3.33, 2);
    });

    test("edge case: one function", () => {
        const double = x => x * 2;
        expect(pipe(double)(5)).toBe(10);
    });

    test("error case: invalid function throws an error", () => {
        const pipeline = pipe(x => x + 1, "not a function");
        expect(() => pipeline(5)).toThrow();
    });
})


// Compose

describe("compose", () => {
    test("happy path: execures functions from right to left", ()=> {
        const addTwo = x => x+2;
        const multiplyThree = x => x * 3;

        const result = compose(addTwo, multiplyThree)(4);
        expect(result).toBe(14);
    });

    test("edge case: one function", () => {
        const double = x => x * 2;
        expect(compose(double)(5)).toBe(10);
    });

    test("error case: invalid function throws an error", () => {
        const pipeline = compose(x => x + 1, "not a function");
        expect(() => pipeline(5)).toThrow();
    });
})


// Curry

describe("curry", ()=> {
    test("happy path: supports multiple arguementes", () => {
        const add = (a, b, c) => a + b + c;
        const curriedAdd = curry(add);
        expect(curriedAdd(1)(2)(3)).toBe(6);
    });

    test("edge case: accepts all arguments at once", () => {
        const multiply = (a,b,c) => a*b*c;
        const curriedMultiply = curry(multiply);
        expect(curriedMultiply(2, 3, 4)).toBe(24);
    });

    test("error case: original function error is thrown", () => {
        const fallingFunction = (a, b) => {
            if(typeof a !== "number") {
                throw new Error("a must be a number");
            }

            return a + b;
        };

        const curried = curry(fallingFunction);
        expect(() => curried("wrong")(2)).toThrow();
    });
});


//  Partial

describe("partial", () => {

    test("happy path: pre fills arguments", () => {
        const add = (a, b, c) => a + b + c;
        const addFive = partial(add, 2, 3);
        expect(addFive(4)).toBe(9);
    });

    test("edge case: no preset arguments", () => {
        const multiply = (a, b, c) => a * b;
        const partialMultiply = partial(multiply);
        expect(partialMultiply(3, 4)).toBe(12);
    });

    test("error case: original function error is thrown", () => {
        const fallingFunction = () => {
            throw new Error("Something went wrong");
        }
        const partialFunction = partial(fallingFunction);
        expect(() => partialFunction()).toThrow();
    });
});
