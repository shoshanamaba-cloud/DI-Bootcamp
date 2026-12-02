class Device {
    readonly serialNumber: number 
    
    constructor (serialNumber: number){
        this.serialNumber = serialNumber 
    }

    deviceInfo(): string{
        return `Device Serial number is ${this.serialNumber}`
    }
}

class Laptop extends Device{
    model: string;
    price: number;

    constructor (serialNumber: number, model: string, price: number){
        super(serialNumber)
        this.model = model;
        this.price = price;
    }

    override deviceInfo(): string {
        return `Serial Number:${this.serialNumber}, Model: ${this.model}, price: ${this.price}`
    }
}

let myLaptop = new Laptop(12345, "Asus", 5000);

console.log(myLaptop.deviceInfo());