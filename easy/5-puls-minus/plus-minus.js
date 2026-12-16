function plusMinus(arr) {

    let n = arr.length;
    if (n === 0) return -1;

    let zero = [];
    let plus = [];
    let minus = [];

    for (let i = 0; i < n; i++) {
        if (arr[i] === 0) zero.push(arr[i]);
        if (arr[i] > 0) plus.push(arr[i])
        if (arr[i] < 0) minus.push(arr[i]);
    }
    console.log(plus, minus, zero);

    console.log(
        (plus.length / n).toFixed(6),
    )
    console.log(
        (minus.length / n).toFixed(6),
    )
    console.log(
        (zero.length / n).toFixed(6)

    )
    return [
        (plus.length / n).toFixed(6),
        (minus.length / n).toFixed(6),
        (zero.length / n).toFixed(6)
    ];
}

module.exports = plusMinus;