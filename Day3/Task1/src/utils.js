function chunk(arr, size) {

    if(!Number.isInteger(size) || size <= 0) {
        throw new Error("size must be a positive integer");
    }

    let result = [];

    for(let i =0; i < arr.length; i += size){
        result.push(arr.slice(i, i+size));
    }

    return result;
}

function zip(arr1, arr2) {

    if(!Array.isArray(arr1) || !Array.isArray(arr2)) {
        throw new TypeError("Both arguments must be arrays");
    }

    let result = [];
    let maxLength = Math.max(arr1.length, arr2.length);

    for(let i = 0; i< maxLength; i++) {
        if (arr1[i] !== undefined) {
            result.push(arr1[i]);
        }

        if(arr2[i] !== undefined) {
            result.push(arr2[i]);
        }
    }

    return result;
}

function groupBy(arr, keyFunction) {
    let result = {};
    for (let item of arr) {
        let key = keyFunction(item);

        if(!result[key]) {
            result[key] = [];
        }

        result[key].push(item);
    }
    return result;
}

function pipe(...functions) {
    return function (value) {
        return functions.reduce((result, fn) => fn(result), value);
    };
}

function compose(...functions) {
    return function (value) {
        return functions.reduceRight((result, fn) => fn(result), value);
    };
}

function curry(fn) {
    function curried(...args) {
        if(args.length >= fn.length) {
            return fn(...args);
        };

        return (...nextArgs) => {
            return curried(...args, ...nextArgs);
        };
    };

    return curried;
}

function partial(fn, ...presetArgs) {
    return function (...laterArgs) {
        return fn(...presetArgs, ...laterArgs);
    };
}


module.exports = {
    chunk, zip, groupBy, pipe, compose, curry, partial
};