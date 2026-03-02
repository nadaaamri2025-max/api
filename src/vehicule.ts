interface Vehicule{
 make: string;
 model: string;
 year: number;
 start(): void;
}
class Car implements Vehicule{
    model: string;
    make: string;
    year: number;
    constructor(make: string, model: string, year: number){
        this.make = make;
        this.model = model;
        this.year = year;
    }
    
}