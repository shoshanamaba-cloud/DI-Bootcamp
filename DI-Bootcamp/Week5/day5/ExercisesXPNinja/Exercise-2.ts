function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
    return object[key];
}

// Test
let user = {
    name: "Ana",
    age: 25,
    isStudent: true
};

console.log(getProperty(user, "name"));      // Ana
console.log(getProperty(user, "age"));       // 25
console.log(getProperty(user, "isStudent")); // true