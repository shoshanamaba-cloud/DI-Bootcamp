class Employee {
    protected userName : string;
    protected salary : number;

    constructor (userName : string, salary : number){
        this.userName = userName;
        this.salary = salary;
    }

    getDetails(): string{
        return `Employee: ${this.userName}, salary: ${this.salary}`;
    }

}

class Manager extends Employee {
    public department : string;
    
    constructor(userName: string, salary: number, department: string){
        super(userName, salary)
        this.department = department;
    }

    getDetails():string{
        return super.getDetails() + ` department: ${this.department}`;
    }
}

let regionalManager= new Manager ("John", 10000, "South");

console.log(regionalManager.getDetails());