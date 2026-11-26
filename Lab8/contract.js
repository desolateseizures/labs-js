'use strict';

function contract(fn, ...types) {
    const argtypes = types.slice(0, -1);
    const returntype = types[types.length - 1];

    const check = (value, type, label) => {
        if (!(Object(value) instanceof type)) {
            throw new TypeError(`Expected ${label} to be of type ${type.name}`);
        }
    };

    return (...args) => {
        if (args.length !== argtypes.length) {
            throw new TypeError(
                `Expected ${argtypes.length} arguments, but got ${args.length}`
            );
        }
        args.forEach((arg, i) => check(arg, argtypes[i], `argument ${i + 1}`));

        const result = fn(...args);
        check(result, returntype, 'Result');
        return result;
    }
};

const add = (a,b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res = addNumbers(2, 3);
console.dir(res);

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello, ', 'World!');
console.dir(res2);

try {
    addNumbers(2, '3');
} catch (e) {
    console.log('TypeError пойман:', e.message);
}