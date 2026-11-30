function processValue(value: number | string): string {
    if (typeof value === "number") {
        return `$${value.toFixed(2)}`;
    }

    return value.split("").reverse().join("");
};

console.log(processValue(5363));
console.log(processValue("Goodbye!"));