'use strict';

function removeElement(array, item) {
    const index = array.indexOf(item);
    if (index !== -1) {
        array.splice(index, 1);
    }
}

const arrayNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
removeElement(arrayNum, 7);
console.log(arrayNum);

const arrayCity = ['Rivne', 'Lviv', 'Kyiv', 'Kharkiv', 'Odessa'];
removeElement(arrayCity, 'Kharkiv');
removeElement(arrayCity, 'Lviv');
console.log(arrayCity);