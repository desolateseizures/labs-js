'use strict';

function store(value) {
    return () => value;
}

const read = store(42);
const value = read();
console.log(value); 