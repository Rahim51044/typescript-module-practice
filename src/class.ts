// OOP class to object

class Animal {
  // public name: string;
  // public spacies: string;
  // public sound: string;

  constructor (public name: string, public spacies: string, public sound:string) {
    // this.name = name,
    // this.spacies = spacies,
    // this.sound = sound
  }
makeSound () {
  console.log(`${this.name} is making sound ${this.sound}`)
}
}




const dog = new Animal ("dogesh vai", "dog", "ghew ghew");
const cat = new Animal ("cat vai", "cat", "mew mew")

dog.makeSound()


