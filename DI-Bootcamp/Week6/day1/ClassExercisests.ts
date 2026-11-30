class Point {
    x:number;
    y:number;
    constructor (x=0, y=0){
        this.x = x;
        this.y = y;
    }
    calculateDistance(x: number, y: number): number{
        return Math.sqrt(Math.abs(x -this.x)**2 + Math.abs(y-this.y)**2);
    }
    get.coordinates(): string{
        return `x = ${this.x} y = ${this.y}`;
    }
}