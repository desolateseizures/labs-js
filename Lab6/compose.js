'use strict';

const compose = (...fns) => {
    for (const fn of fns) {
        if (typeof fn !== 'function') {
            throw new Error('compose: анлак усі аргументи повинні бути функціями');
        }
    }

    const handlers = [];

    const f = (x) => {
        try {
            return fns.reduceRight((acc, fn) => fn(acc), x);
        } catch (error) {
            handlers.forEach(handler => handler(error));
            return undefined;
        }
    };

    f.on = (event, handler) => {
        if (event === 'error') {
            handlers.push(handler);
        }

        return f;
    };

    return f;
};

const inc = x => ++x;
const twice = x => x * 2;
const cube = x => x ** 3;

const f = compose(inc, twice, cube);
console.log(f(5));

const bad = compose(inc, () => { throw new Error('анлак братан'); });
bad.on('error', e => console.log('Фейл:', e.message));
console.log(bad(1));
