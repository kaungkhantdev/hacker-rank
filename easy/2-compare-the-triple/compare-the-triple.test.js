const { compareTheTriple } = require('./compare-the-triple');

describe('CompareTheTriple', () => {
    test('Should return true when the triple is empty', () => {
        let a = [];
        let b = [];
        expect(compareTheTriple(a, b)).toEqual(-1);
    })

    test('base case', () => {
        let a = [5, 6, 7]
        let b = [3, 6, 10]

        expect(compareTheTriple(a, b)).toEqual([1, 1]);
    })

    test('multiple case', () => {
        let a = [5, 6, 7, 4,]
        let b = [3, 6, 10, 2]

        expect(compareTheTriple(a, b)).toEqual([2, 1]);
    })

    test('multiple case', () => {
        let a = [17, 28, 30]
        let b = [99, 16, 8]

        expect(compareTheTriple(a, b)).toEqual([2, 1]);
    })

})