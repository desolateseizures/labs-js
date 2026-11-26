'use strict';

function iterate(obj, callback) {
    for (const key of Object.keys(obj)) {
        callback(key, obj[key], obj);
    }
}

const obj = { a: 1, b: 2, c: 3 };
iterate(obj, (key, value) => {
    console.log({ key, value });
});

