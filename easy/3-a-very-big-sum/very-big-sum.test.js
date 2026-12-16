const { aVeryBigSum } = require('./very-big-sum');

describe("Very big Sum", () => {

    test("sum", () => {
        expect(aVeryBigSum([3,4])).toBe(7);
    })

    test("sum", () => {
        expect(aVeryBigSum([1000000001, 1000000002, 1000000003, 1000000004, 1000000005])).toBe(5000000015);
    })
})