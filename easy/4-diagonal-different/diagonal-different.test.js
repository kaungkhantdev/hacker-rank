const diagonalDifferent = require("./diagonal-different");

describe("diagonalDifferent", () => {
    test("empty case", () => {
        let arr = [[]];
        expect(diagonalDifferent(arr)).toBe(-1);
    })

    test("single case", () => {
        let arr = [[1, 2, 3], [4, 5, 6], [9, 8, 9]];
        expect(diagonalDifferent(arr)).toBe(2);
    })

    test("single case", () => {
        let arr = [[11, 2, 4], [4, 5, 6], [10, 8, -12]];
        expect(diagonalDifferent(arr)).toBe(15);
    })

    test("multiple cases", () => {
        let arr = [
            [-1, 1, -7, -8],
            [-10, -8, -5, -2],
            [0, 9, 7, -1],
            [4, 4, -2, 1]
        ];
        expect(diagonalDifferent(arr)).toBe(1);
    })
})