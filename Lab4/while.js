'use strict';

const totalsum = (...args) => {
    let sum = 0;
    let i = 0;
    while (i < args.length) {
        sum += args[i];
        i++;
    }
    return sum;
};

console.log(totalsum())
console.log(totalsum(1, 2, 3, 4, 5))
