function getDetails(userName: string, age: number): [string, number, string] {
    return [
        userName,
        age,
        `Hello, ${userName}! You are ${age} years old.`
    ];
}

const details = getDetails("Alice", 25);
console.log(details);