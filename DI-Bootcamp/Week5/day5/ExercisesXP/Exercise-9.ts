function greet(name: string): string;
function greet(): string;

function greet(name: string = "stranger"): string {
    return `Hello, ${name}!`;
}

console.log(greet("Shoshana"));
console.log(greet());