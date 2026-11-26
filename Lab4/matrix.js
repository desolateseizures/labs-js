'use strict';

const max = (matrix) => {
    let result = -Infinity;
    for (const row of matrix) {
        for (const value of row) {
            if (value > result) {
                result = value;
            }
        }
    }
    return result;
};

const m = max([[3, 5, 0], [10, -3, 9], [11, 4, 15]]);
console.log(m);