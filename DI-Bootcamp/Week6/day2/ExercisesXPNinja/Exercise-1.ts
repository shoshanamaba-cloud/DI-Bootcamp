
class Employee {
    public firstName: string;
    private age: number;
    protected salary: number;

    constructor(firstName: string, age: number, salary: number) {
        this.firstName = firstName;
        this.age = age;
        this.salary = salary;
    }

    protected calculateBonus() {
        return this.salary * 0.25;
    }

    public getSalaryDetails(): number | number[] {
        return this.salary;
    }
}

class Manager extends Employee {
    constructor(firstName: string, age: number, salary: number) {
        super(firstName, age, salary);
    }

    public override getSalaryDetails() {
        return [this.salary, this.calculateBonus()];
    }
}

class ExecutiveManager extends Manager {
    constructor(firstName: string, age: number, salary: number) {
        super(firstName, age, salary);
    }

    approveBudget() {
        return `Approve ${this.calculateBonus()}`;
    }
}

let ExecMan = new ExecutiveManager("Shoshi", 27, 10000);

console.log(ExecMan.approveBudget());
console.log(ExecMan.getSalaryDetails());