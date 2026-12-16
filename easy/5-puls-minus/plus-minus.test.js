const plusMinus = require('./plus-minus');

describe('PlusMinus', () => {
    test('Empty case', () => {
        let arr = [];
        expect(plusMinus(arr)).toBe(-1);
    })

    test('Single positive case', () => {
        let arr = [1,1,0,-1,-1];
        expect(plusMinus(arr)).toEqual([
            "0.400000",
            "0.400000",
            "0.200000"
        ]);
    })

    test('Single negative case', () => {
        let arr = [-4, 3, -9, 0, 4, 1]
        expect(plusMinus(arr)).toEqual([
            "0.500000",
            "0.333333",
            "0.166667"
        ]);
    })

    test('Single positive case', () => {
        let arr = [1, 2, 3, -1, -2, -3, 0, 0]
        expect(plusMinus(arr)).toEqual([
            "0.375000",
            "0.375000",
            "0.250000"
        ])
    })

    test('Multiple negative case', () => {
        let arr = [
            -100, 100, 0, 0, 0, -100, 100, 0, -100, 100,
            100, 0, 0, 0, 0, -100, -100, -100, 0, -100,
            0, 100, 100, -100, -100, 100, 100, 100, 100, -100,
            -100, -100, -100, 100, 0, 0, 100, 0, 0, -100,
            -100, -100, -100, -100, -100, 100, 100, 0, 100, 100,
            -100, -100, -100, 0, 100, -100, 0, 100, 100, -100,
            100, -100, 0, -100, -100, 100, 0, 0, -100, 0,
            -100, -100, 100, -100, 100, 0, 100, -100, -100, -100,
            100, 100, 100, 100, 0, -100, 0, 100, 100, 100,
            0, -100, -100, 0, 0, 100, 0, -100, 100, 100
        ];
        expect(plusMinus(arr)).toEqual([
            "0.340000",
            "0.380000",
            "0.280000"
        ])
    })
})