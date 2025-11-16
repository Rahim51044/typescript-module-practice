// const friends: string[] = ['Mr. X', 'Mr. Y', 'Mr Z'];
type GenericArray<T> = Array<T>

const friends: GenericArray<string> = ['Mr. X', 'Mr. Y', 'Mr Z'];


// const rollNumber: number[] = [4, 7, 11];
const rollNumber: GenericArray<number> = [4, 7, 11];

// const isEligibleList: boolean[] = [true, false, true]
const isEligibleList: GenericArray<boolean> = [true, false, true]



type Coordinates<X, Y> = [X, Y];

const coordinates1: Coordinates<number, number> = [20, 30]
const coordinates2: Coordinates<string, string> = ['20', '30']



const userList:GenericArray<{name:string; age: number}> = [
  {
    name: "Mr X",
    age: 22
  },
  {
    name: "Mr. Y",
    age: 25
  }
]