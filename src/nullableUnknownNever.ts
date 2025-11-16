const getUser = (input: string | null) => {
  if(input) {
    console.log(`from DB: ${input}`)
  }
  else{
    console.log('From DB: All user')
  }
}

getUser(null)


const discountCalculator = (input:unknown) => {
if(typeof input === 'number') {
  const discountedPrize = input * 0.1;
  console.log(discountedPrize);

}
  else if(typeof input === 'string') {
    const [discountedPrize] = input.split(" ");
    console.log(Number(discountedPrize)*0.1)
  }
  else{
    console.log('wrong input')
  }
}


discountCalculator(100);
discountCalculator('100 taka');
discountCalculator(null)

const throwError = (msg: string) : never => {
  throw new Error (msg)
}

throwError ('error......')