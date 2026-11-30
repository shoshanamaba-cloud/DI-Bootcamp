class Point {
    constructor (x=0, y=0){
        this.x = x;
        this.y = y;
    }
    calculateDistance(x, y){
        return Math.sqrt(Math.abs(x -this.x)**2 + Math.abs(y-this.y)**2);
    }
    get.coordinates(){
        return `x = ${this.x} y = ${this.y}`;
    }
}
