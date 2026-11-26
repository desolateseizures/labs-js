'use strict';

function totalsum(...args) {
    return args.reduce((totalsum, num) => totalsum + num, 0);
}

console.log(totalsum())
console.log(totalsum(1, 2, 3, 4, 5))