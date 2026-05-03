interface Vehicle{
    make: string,
    model: string,
    year: number,
    start: ()=> void
}

class Car implements Vehicle{
    make;
    model;
    year;
    // start;
    constructor(make: string, model: string, year: number){
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start(){
        console.log("Car Engine started")
    }
}

const Mercedez = new Car("Mercedez Benz", "gle 450", 2020);
const Hilux = new Car("Toyota", "Hilux 2017", 2017);
// Mercedez.start();

console.log(Mercedez);
console.log(Hilux);
Mercedez.start()