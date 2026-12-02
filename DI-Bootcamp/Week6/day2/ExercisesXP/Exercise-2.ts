class Product {
    readonly id: number;
    name: string;
    price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
    getProductInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}, Price: ${this.price}`;
    }
}
let milk = new Product(1, "Milk", 2.5);
milk.id = 2; // This line will cause a compilation error because 'id' is readonly