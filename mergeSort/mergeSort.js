function mergeSort(arr) {
    // Base case: arrays with 0 or 1 element are already sorted
    if (arr.length <= 1) {
        return arr
    }

    // Split the array in half
    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    // Recursively sort each half and merge them
    console.log(`left = ${left}`)
    console.log(`right = ${right}`)
    return merge(mergeSort(left), mergeSort(right));

}

// mergeSort([3, 2, 1, 13, 8, 5, 0, 1])

function merge(left, right) {
    const result = [];
    let leftIndex = 0
    let rightIndex = 0

    //COmpare element form each half and push the smaller one
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex])
            console.log(result)
            leftIndex++
        } else {
            result.push(right[rightIndex])
            console.log(result)
            rightIndex++
        }
    }

    // Push any remaining element from either half
    while (leftIndex < left.length) {
        result.push(left[leftIndex])
        leftIndex++
    }

    while (rightIndex < right.length) {
        result.push(right[rightIndex])
        rightIndex++
    }

    return result
}

console.log(mergeSort([105, 79, 100, 110]))
// module.exports = mergeSort
