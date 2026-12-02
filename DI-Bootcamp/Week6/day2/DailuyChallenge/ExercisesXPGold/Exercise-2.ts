class Car {
    public readonly make : string;
    private readonly model: string;
    public year : number;

    constructor (make: string, model: string, year: number){
        this.make = make;
        this.model = model;
        this.year = year;
    }

    getCarDetails(): string {
        return `${this.make}, ${this.model}, ${this.year}`
    }
}

let newCar = new Car ("Honda", "Civic", 2005);

newCar.make = "Toyota";
newCar.model = "whatever";