'use strict';

const totalsum = (...args) => {
    let sum = 0;
    for (let i = 0; i < args.length; i++) {
        sum += args[i];
    }
    return sum;
}

console.log(totalsum())
console.log(totalsum(1, 2, 3, 4, 5))