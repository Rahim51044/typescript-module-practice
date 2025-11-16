
// constraint": strict rules deya

type Student = {id: number, name: string, dateOfBirth: string, class: string}
const addStudentToCourse = <T extends Student > (studentInfo: T) => {
  return {
    course: "Next Level",
    ...studentInfo
  }
}

const student1 = {
  id: 123,
  name: "rahim",
  hasPen: true
};

const student2 = {
  id: 321,
  name: "Farhan",
  hasCar: true,
  isMarried: true
}

const student3 = {
  id: 23,
  name: "rahim",
  hasWatch: true,
  dateOfBirth: "20,10,2020",
  class: "1"
}

const result = addStudentToCourse(student3);
console.log(result)