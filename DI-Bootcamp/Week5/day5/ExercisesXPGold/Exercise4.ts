function welcomeUser(name: string, greeting?: string): string {
    if (greeting) {
        return `${greeting}, ${name}!`;
    }

    return `Hello, ${name}!`;
}

console.log(welcomeUser("Ana"));
console.log(welcomeUser("David", "Good morning"));