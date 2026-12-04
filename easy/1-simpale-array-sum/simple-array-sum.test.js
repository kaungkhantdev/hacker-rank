const { sum } = require('./simple-array-sum');

describe('SimpleArray Sum', () => {
    test('return -1 when arr length is 0', () => {
        let arr = [];
        expect(sum(arr)).toBe(-1);
    })

    test('constraints 0 < n, ar[i] <= 1000', () => {
        let arr = [-1, 9, 100001];
        expect(sum(arr)).toBe(-1);
    })

    test('total 30', () => {
        let arr = [10,20]
        expect(sum(arr)).toBe(30);
    })
})