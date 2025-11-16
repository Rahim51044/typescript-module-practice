

const arrayOfNum: number[] = [1, 4, 6]

const arrayOfStringUsingMap: string[] = arrayOfNum.map((num) => num.toString());
console.log(arrayOfStringUsingMap)


type AreaOfNum = {
  height: number;
  weight: number;
}

type Area <T> = {
  [key in keyof T] : T[key];
}

const area1: Area<{height: string, weight: number}> = 
{
  height: '50',
  weight: 40
}