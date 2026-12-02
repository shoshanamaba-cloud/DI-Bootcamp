interface Shape {
    color: string;
    getArea(): number; 
}

interface Rectangle extends Shape{
    readonly width: number;
    readonly height: number;
    getPerimeter(): number;
}

class MyRectangle implements Rectangle{
    color: string;
    readonly width: number;
    readonly height: number;

    constructor(color: string, width: number, height: number){
        this.color=color;
        this.width= width;
        this.height= height;
    }
    
    getArea(){
        return this.width * this.height
    }

    getPerimeter(){
        return 2 * (this.width + this.height);
    }
}

const rectangle = new MyRectangle("red", 10, 5);

console.log(rectangle.getArea());     
console.log(rectangle.getPerimeter()); 