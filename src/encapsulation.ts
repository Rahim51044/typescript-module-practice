
// access >> modify

// class BankAccount {
//   public readonly userId: number;
//   public userName: string;
//   private _userBalance: number;

//   constructor(userId: number, userName: string, userBalance: number) {
//     this.userId = userId;
//     this.userName = userName;
//     this._userBalance = userBalance;
//   }

//   private addBalance(balance: number) {
//     this._userBalance = this._userBalance + balance;
//   }
 
//   callHiddenMethod(balance:number){
//     this.addBalance(balance)
//   }

// }

// class StudentBankAccount extends BankAccount {
//   test() {
    

//   }
// }

// const mezbaBhaiAccount = new BankAccount(111, "Mezba", 20);









// {
//   let name = "dog";
//   let dob = "2020-01-01";
//   let sound = "Bark";
//   let favoriteToy = "Ball";


//   function dogAge (dob: string): number {
//     const age = Date.now() - new Date(dob).getTime();
//     return Math.floor(age / (1000*60*60*24*365.25));   
//   }

//   function makeSound(name: string, sound: string) {
//     return `${name} says ${sound}`
//   }
//   console.log(dogAge(dob));
//   console.log(makeSound(name, sound)) 
// }






class Animal {
  name: string;
  dob: string;
  sound: string;

  constructor(name: string, dob: string, sound: string){
    this.name = name;
    this.dob = dob;
    this.sound =sound;
  }

  dogtAge () {
    const age = Date.now() - new Date(this.dob).getTime();
    return Math.floor(age / (1000*60*60*24*365.25));   
  }
  makeSound() {
    return `${this.name} says ${this.sound}`
  } 
}

const dog = new Animal("Montu", "2000-01-01", "Bark")
const cat = new Animal("Fiona", "2020,01,01", "Mew")
console.log(cat.dogtAge());
console.log(cat.makeSound())
