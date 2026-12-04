function sum(arr) {
    if (arr.length === 0) return -1;
    return arr.reduce((acc, cur) => {
        if (cur < 0 || cur > 1000) return -1;
        return acc + cur;
    }, 0);
}

module.exports = {
    sum: sum,
}