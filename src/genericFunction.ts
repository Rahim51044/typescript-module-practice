// Generic Function

// const createArrayWithString = (value: string) => [value];

// const createArrayWithNumber = (value: number) => [value];

// const createArrayWithUserObj = (value: {id: number, name: string}) => {
//   return [value]
// };


const createArrWithGeneric = <T> (value: T ) => {
  return [value]
}


const arrString = createArrWithGeneric("apple");
const arrNum = createArrWithGeneric(222);
const arrObj = createArrWithGeneric({
  id: 123,
  name: "Next Level"
})



// Tuple
const createArrayWithTuple = (param1: string, param2: string) => [
  param1,
  param2
]


const createArrTupleWithGeneric = <X, Y> (param1: X, param2: Y) => [
  param1,
  param2
]


const res1 = createArrTupleWithGeneric('rahim', false);
const res2 = createArrTupleWithGeneric(222, {name: 'rahim'});



const addStudentToCourse = <T> (studentInfo: T) => {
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

const result = addStudentToCourse(student2);
console.log(result)