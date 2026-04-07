const mergeSort = require('./mergeSort');

describe("Merge Sort Algorithm", () => {
    test("Sorting empty array", () => {
        expect(mergeSort([])).toEqual([])
    })

    test("Sorting a single element array", () => {
        expect(mergeSort([73])).toEqual([73])
    })

    test("Sorting a sorted multi element array", () => {
        expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5])
    })

    test("Sorting an unsorted multi element array", () => {
        expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13])
    })

    test("Sorting more unsorted multi element array", () => {
        expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110])
    })
})