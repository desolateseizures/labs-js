'use strict';

const totalsum = (...args) => {
    let sum = 0;
    for (const i of args) {
        sum += i;
    }
    return sum;
}

console.log(totalsum())
console.log(totalsum(1, 2, 3, 4, 5))