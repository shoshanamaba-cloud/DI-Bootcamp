function sumNumbersInArray(array: (number | string)[]): number {
    let sum: number = 0;

    array.forEach(element => {
        if (typeof element === "number") {
            sum = sum + element;
        }
    });

    return sum;
}

console.log(sumNumbersInArray([1, "hello", 5, "world", 10]));