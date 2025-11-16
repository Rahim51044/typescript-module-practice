
class Parent {
    name: string;
  age: number;
  address: string;

  constructor (name: string, age: number, address: string) {
  this.name = name;
  this.age = age;
  this.address = address
  }

  getSleep (numOfHours: number) {
    console.log(`${this.name} ${numOfHours} ghonta ghumai`)
  }
}






class Student extends Parent {
  // name: string;
  // age: number;
  // address: string;

  // constructor (name: string, age: number, address: string) {
  // this.name = name;
  // this.age = age;
  // this.address = address
  // }

  // getSleep (numOfHours: number) {
  //   console.log(`${this.name} ${numOfHours} ghonta ghumai`)
  // }
}

const student1 = new Student ("Mr. Fakibaaz", 18, "Bangladesh");

student1.getSleep(15);



class Teacher extends Parent {
  // name: string;
  // age: number;
  // address: string;
  designation: string; // extra property

  constructor (name: string, age: number, address: string, designation: string) {
  // this.name = name;
  // this.age = age;
  // this.address = address;

  super(name, age, address);
  this.designation = designation
  }

  // getSleep (numOfHours: number) {
  //   console.log(`${this.name} ${numOfHours} ghonta ghumai`)
  // }


  takeClass(numOfClass: number) {
    console.log(`${this.name} ${numOfClass} ghonta class nei`)
  }
}

const teacher1 = new Teacher("Mr. Smart Teacher", 25, "Bangladesh", "Senior Teacher")

teacher1.takeClass(4)