
const biyerJonnoEligible = (age: number) => {
  // if(age>=21){
  //   console.log('you are eligible')
  // }
  // else{
  //   console.log('you are not eligible')
  // }


  const result = age >= 21 ? 'you are eligible' : 'you are not eligible'
  console.log(result) 
}

biyerJonnoEligible(22)


const userTheme = undefined;

const selectedTheme = userTheme ?? "Light Theme"

// console.log(selectedTheme)


const isAuthenticated = '';

const resultWithTernary = isAuthenticated ? isAuthenticated : "you are guest";
const resultWithNullsh = isAuthenticated?? "you are guest";

console.log({resultWithTernary}, {resultWithNullsh})

