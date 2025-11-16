// OOP: instance of type guart / type narrowing

class Person {
  name: string;

  constructor(name: string){
    this.name= name
  }
  getSleep(numOfHours: Number){
    console.log(`${this.name} doinik ${numOfHours} ghonta ghumai`  )
  }
}



class Student extends Person {
  constructor(name: string){
    super(name)
  }



  doStudy(numOfHours: Number){
    console.log(`${this.name} doinik ${numOfHours} ghonta study kore`  )
  }
}


class Teacher extends Person {
  constructor(name: string) {
    super(name)
  }

  takeClass(numOfHours: Number){
    console.log(`${this.name} doinik ${numOfHours} ghonta class nei`  )
  }

}

// Function Guard

const isStudent = (user: Person) => {
  return user instanceof Student;
}

const isTeacher = (user: Person) => {
  return user instanceof Teacher;
}

const getUserInfo = (user: Person) => {
  if(isStudent(user)) {
    user.doStudy(10)
  }
  else if(isTeacher(user)) {
    user.takeClass(5)
  }
  else{
    user.getSleep(15)
  }
};

const student1 = new Student("Mr. Student");
const teacher1 = new Teacher("Mr. Teacher")
const person1 = new Person("mr person")

getUserInfo(person1);