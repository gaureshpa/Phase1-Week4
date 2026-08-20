// Task 1 (40 min) - Higher-Order Function Utilities
// 445. Implement pipe(fn1, fn2, ...) - composes left to right: pipe(double, addOne)(5) === 11
// 446. Implement compose(fn1, fn2, ...) - composes right to left
// 447. Implement curry(fn) - converts multi-argument to unary chain: curry((a,b,c) => a+b+c)(1)(2)(3)=== 6
// 448. Implement partial(fn, ...presetArgs) - partially applies arguments
// 449. Test all four with at least three examples each

// pipe (left to right)

function pipe(...functions) {
    return function (value) {
        return functions.reduce((result, fn) => {
            return fn(result);
        }, value);
    };
}

const double = x => x * 2;
const addOne = x => x + 1;
const square = x => x * x;

console.log("Left to Right")
console.log(pipe(double, addOne, square)(5));
console.log(pipe(double, square)(5));
console.log(pipe(double, addOne)(5));

// compose (Right to Left)

function compose(...functions) {
    return function (value) {
        return functions.reduceRight((result, fn) => {
            return fn(result);
        }, value)
    }
}

console.log("Right to Left");
console.log(compose(double, addOne, square)(5));
console.log(compose(double, square)(5));
console.log(compose(double, addOne)(5));

//curry 

function curry(fn) {
    function curried(...args) {
        if(args.length >= fn.length) {
            return fn(...args);
        }
        return function(...nextArgs) {
            return curried(...args, ...nextArgs);
        };
    }
    return curried;
}

const addThree = (a, b, c) => a + b + c;
const mulThree = (a, b, c) => a * b * c;
const joinNums = (a, b, c) => `${a}${b}${c}`;

console.log(curry(addThree)(1)(2)(3));
console.log(curry(mulThree)(4)(5)(6));
console.log(curry(joinNums)(7)(8)(9));

// partial

function partial(fn, ...presetArgs) {
    return function (...laterArgs) {
        return fn(...presetArgs, ...laterArgs);
    };
}


const greet = (greeting, name) => `${greeting}, ${name}`;

const addFive = partial(addThree, 5);
const multiplyByTwo = partial(mulThree, 2);
const sayHello = partial(greet, "Hello");

console.log(addFive(10, 20));
console.log(multiplyByTwo(3, 4));
console.log(sayHello("Niall"));


