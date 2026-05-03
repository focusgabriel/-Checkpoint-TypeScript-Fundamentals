"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    make;
    model;
    year;
    // start;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car Engine started");
    }
}
const Mercedez = new Car("Mercedez Benz", "gle 450", 2020);
// Mercedez.start();
console.log(Mercedez);
Mercedez.start();
