function myFunction (givenNumber :number) : string {
    if (givenNumber > 0) {
        return `The number is positive`
    } if (givenNumber === 0) {
        return `The number is 0`
    } else {
        return `The number is negative`
    }
};

console.log(myFunction(3));
console.log(myFunction(-39));
console.log(myFunction(0));