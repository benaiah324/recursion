function fib(n) {
    let arr = [0, 1]
    if (n === 1) {
        return [0]
    }
    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 2] + arr[i - 1])
    }
    return arr
}


function fibRec(n) {
    console.log("This is printed recursively")
    if (n === 1) return [0]
    if (n === 2) return [0, 1]

    const prev = fibRec(n - 1)
    const nextNum = prev[prev.length - 1] + prev[prev.length - 2]

    return [...prev, nextNum]


}

console.log(fibRec(8))


