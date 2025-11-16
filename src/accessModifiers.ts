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

  addBalance(balance: number){
    this.userBalance = this.userBalance + balance;
  }
}

const rahimBankAccount = new BankAccount(111, "Rahim", 20);

rahimBankAccount.addBalance(100)
rahimBankAccount.addBalance(50)
console.log(rahimBankAccount)

