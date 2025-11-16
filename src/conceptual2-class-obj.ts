
class Pizza {
  topping: string;
  size: number;

  constructor(topping: string, size: number){
    this.topping = topping;
    this.size = size;
  }

  serve () {
    return `Serving a ${this.size} inchi ${this.topping} pizza`
  }
}

const pizza = new Pizza("Cheese", 10);
// console.log(pizza.serve())



class Car {
  brand: string;
  speed: number;


  constructor(brand: string, speed: number){
    this.brand = brand;
    this.speed = speed;
  }

  drive(){
    return `${this.brand} ${this.speed}`
  }
}

const tesla = new Car("Tesla", 250);
const toyota =  new Car("Toyota", 100)

console.log(toyota.drive())