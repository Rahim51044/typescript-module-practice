// access >> modifier

class BankAccount {
  public readonly userId: number;
  public userName: string;
  private userBalance: number;

  constructor(userId: number, userName: string, userBalance: number){
    this.userId = userId;
    this.userName = userName;
    this.userBalance = userBalance
  }

  // balance ke set kortese
  // addBalance(balance: number){
  //   this.userBalance = this.userBalance + balance;
  // }

  // setter use kore korte chai
  set addBalance (amount: number){
    this.userBalance= this.userBalance + amount;
  }

  // get korbo

  // getBalance () {
  //   return this.userBalance;
  // }

// getter use kore get korte chai
getBalance () {
  return this.userBalance;
}
}

const rahimBankAccount = new BankAccount(111, "Rahim", 20);

// rahimBankAccount.addBalance(100)
// rahimBankAccount.addBalance(60)
// console.log(rahimBankAccount.getBalance())


rahimBankAccount.addBalance = 100;
rahimBankAccount.addBalance = 40;
console.log(rahimBankAccount.getBalance())