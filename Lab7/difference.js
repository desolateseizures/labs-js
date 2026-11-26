'use strict';

function difference(array1, array2) {
    return array1.filter((x) => !array2.includes(x));
}

console.log(difference([1, 2, 3, 4, 5], [2, 4]));
console.log(difference(['Kyiv', 'Lviv', 'Odessa'], ['Lviv', 'Kharkiv']));