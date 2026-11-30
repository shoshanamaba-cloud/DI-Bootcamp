interface HasNumericProperty {
    [key: string]: number;
}

function multiplyProperty(
    object: HasNumericProperty,
    key: string,
    factor: number
): number {
    return object[key] * factor;
}

// Tests
let product = {
    price: 100,
    quantity: 5
};

let measurements = {
    width: 20,
    height: 10
};

console.log(multiplyProperty(product, "price", 2)); // 200
console.log(multiplyProperty(product, "quantity", 3)); // 15

console.log(multiplyProperty(measurements, "width", 4)); // 80
console.log(multiplyProperty(measurements, "height", 5)); // 50