'use strict';

function removeElements(array, items) {
    for (const item of items) {
        const index = array.indexOf(item);
        if (index !== -1) {
            array.splice(index, 1);
        }
    }
}

const arrayNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
removeElements(arrayNum, [7, 3, 10]);
console.log(arrayNum);

const arrayCity = ['Rivne', 'Lviv', 'Kyiv', 'Kharkiv', 'Odessa'];
removeElements(arrayCity, ['Kharkiv', 'Lviv']);
console.log(arrayCity);