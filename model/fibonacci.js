export function Fibonacci(quantity) {
    // TODO: Implement Fibonacci sequence calculation
    // [1] = 1 [2] = 1 [n] = [n-1] + [n-2]
    // 1, 1, 2, 3, 5, 8, 13, 21

    let count = 0;
    let first = 1;
    let second = 1;

    return {
        [Symbol.iterator]() {
            return {
                next() {
                    if (count < quantity) {
                        let value;
                        if (count === 0 || count === 1) value = 1;
                        else {
                            value = first + second;
                            first = second;
                            second = value;
                        }
                        count++;
                        return {value, done: false};
                    } else return {value: undefined, done: true};
                }
            }
        }
    }
}