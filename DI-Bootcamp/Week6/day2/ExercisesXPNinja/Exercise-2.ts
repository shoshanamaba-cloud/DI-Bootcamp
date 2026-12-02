
class Shape {
    static totalShapes: number = 0;

    constructor() {
        Shape.totalShapes++;
    }

    static getType() {
        return "Shape";
    }
}

class Circle extends Shape {
    radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius ** 2;
    }

    static override getType() {
        return "Circle";
    }
}

class Square extends Shape {
    side: number;

    constructor(side: number) {
        super();
        this.side = side;
    }

    area() {
        return this.side ** 2;
    }

    static override getType() {
        return "Square";
    }
}


let circle1 = new Circle(5);
let circle2 = new Circle(3);
let square1 = new Square(4);

console.log(Shape.totalShapes); 

console.log(Shape.getType()); 
console.log(Circle.getType());
console.log(Square.getType()); 

console.log(circle1.area());
console.log(square1.area());
