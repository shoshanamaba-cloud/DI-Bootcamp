type AdvancedUser = {
    name: string;
    age: number;
    address?: string;
};

function introduceAdvancedUser(user: AdvancedUser): string {
    if (user.address) {
        return `Hello, my name is ${user.name}, I am ${user.age} years old and I live in ${user.address}.`;
    }
    return `Hello, my name is ${user.name}, I am ${user.age} years old.`;
}

let user1: AdvancedUser = {
    name: "Ana",
    age: 25,
    address: "Tel Aviv"
};

let user2: AdvancedUser = {
    name: "David",
    age: 30
};

console.log(introduceAdvancedUser(user1));
console.log(introduceAdvancedUser(user2));