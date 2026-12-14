function compareTheTriple(a, b) {
    if (a.length === 0 || b.length === 0 || a.length !==b.length ) return -1;

    let aMark = [];
    let bMark = [];

    for (let i = 0; i < b.length; i++) {
        if ( a[i] <= 0 || a[i] > 100 || b[i] <= 0 || b[i] > 100) return -1;
        if (a[i] > b[i]) aMark.push(1);
        if (a[i] < b[i]) bMark.push(1);
    }

    aMark = aMark.reduce((acc, cur) => acc + cur, 0);
    bMark = bMark.reduce((acc, cur) => acc + cur, 0);
    return [aMark, bMark];
}

module.exports = { compareTheTriple };