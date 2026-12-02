interface Operation {
    operation : (a : number, b: number) => number;
}

class Addition implements Operation {
    operation = (a: number, b:number): number => {
        return a+b;
    }
}

class Multiplication implements Operation {
    operation = (a: number, b:number): number => {
        return a*b;
    }
}

let addition = new Addition();
let multiplication = new Multiplication();

console.log(addition.operation(5, 3));      
console.log(multiplication.operation(5, 3)); 