function addNormal (num1: number, num2: number) : number 
{
  return num1+num2
}


const addArrow = (num1: number, num2: number) : number => num1+num2;
addArrow(2, 2)


const poorUser = {
  name: "rahim",
  balance: 0,
  addBalance(value: number) : number {
    const totalBalance = this.balance + value;
    return totalBalance;
  }
}
poorUser.addBalance(100000)

const arr: number[] = [1,4,6];

const  sqrarr = arr.map((element: number):number=> element*element)

