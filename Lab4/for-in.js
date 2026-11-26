'use strict';

const persons = {
    lenin: { born: 1870, died: 1924 },
    stalin: { born: 1878, died: 1953 },
    petlura: { born: 1879, died: 1926 },
    skoropadsky: { born: 1873, died: 1937 },
    shevchenko: { born: 1814, died: 1861 },
    chornovil : { born: 1937, died: 1999 },

};

function ages(persons) {
    const result = {};
    for (const key in persons) {
        const person = persons[key];
        result[key] = person.died - person.born;
    }
    return result;
}

console.log(ages(persons));