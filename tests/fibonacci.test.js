import { describe, test, expect } from '@jest/globals';
import { Fibonacci } from '../model/fibonacci.js';

describe('Fibonacci sequence', () => {
    test('first few numbers', () => {
        expect(Array.from(Fibonacci(1)))
            .toEqual([1]);
        expect(Array.from(Fibonacci(2)))
            .toEqual([1, 1]);
        expect(Array.from(Fibonacci(3)))
            .toEqual([1, 1, 2]);
        expect(Array.from(Fibonacci(8)))
            .toEqual([1, 1, 2, 3, 5, 8, 13, 21]);
    });
});