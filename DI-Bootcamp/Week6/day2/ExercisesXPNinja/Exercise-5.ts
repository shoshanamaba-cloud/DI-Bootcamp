interface Product{
    readonly userName: string;
    price: number; 
    discount?: number;
}

interface Electronics extends Product{
    warrantyPeriod: string
}

class Smartphone implements Electronics{
    readonly userName: string;
    price: number;
    warrantyPeriod: string;
    discount?: number;

    constructor (userName: string, price: number, warrantyPeriod: string, discount?: number){
    this.userName = userName;
    this.price = price;
    this.warrantyPeriod = warrantyPeriod;
    this.discount = discount;
    }

    discountPrice(): number{
        return this.price - (this.discount ?? 0);
    }
}