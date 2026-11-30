interface Car {
    make: string,
    model: string,
    year: string
}

function getCarInfo(car: Car): string {
    return `This car's model is ${car.model}, was made by ${car.make}, in the year ${car.year}`;
}


const myCar: Car = {
    make: "toyota",
    model: "2000",
    year: "2020"
};

console.log(getCarInfo(myCar));