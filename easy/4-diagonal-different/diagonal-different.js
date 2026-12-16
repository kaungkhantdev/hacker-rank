function diagonalDifferent(arr) {
    if (arr.flat(Infinity).length  === 0) return -1;
    let startArr = [];
    let endArr = [];

    for (let i = 0; i < arr.length; i++) {
        startArr.push(arr[i][i]);
        endArr.push(arr[i][arr.length - (i + 1)]);
    }
    console.log(startArr, endArr);
    return Math.abs(startArr.reduce((a, b) => a + b, 0) - endArr.reduce((a, b) => a + b, 0));
}

module.exports = diagonalDifferent