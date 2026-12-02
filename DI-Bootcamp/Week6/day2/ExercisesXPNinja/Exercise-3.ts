interface Calculator {
    a: number;
    b: number;

    add(): number;
    substract(): number;
    multiply(): number;
}

class AdvancedCalculator implements Calculator{
    a:number; 
    b:number
    constructor(a: number, b:number){
        this.a = a
        this.b = b
    }
    
    add():number{
        return this.a + this.b
    }

    substract(): number{
        return this.a - this.b
    }

    multiply(): number{
        return this.a * this.b
    }

}