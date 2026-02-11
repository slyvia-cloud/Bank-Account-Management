// Bank acount management program

class BankAccount {
  constructor () {
    this.balance = 0;
    this.transactions = [];
  }
  deposit(amount) {
    if (amount <= 0) {
      return "Deposit amount must be greater than zero."
    }
    this.transactions.push({
      type: "deposit",
      amount: amount
    });
    this.balance += amount;

    return `Successfully deposited $${amount}. New balance: $${this.balance}`
  };

  withdraw(amount) {
    if ( amount <= 0 || amount > this.balance) {
      return "Insufficient balance or invalid amount.";
    }
    this.transactions.push({
      type: "withdraw",
      amount: amount
    });
    this.balance -= amount;
    return `Successfully withdrew $${amount}. New balance: $${this.balance}`
  };

  checkBalance() {
    return `Current balance: $${this.balance}`
  }

  listAllDeposits() {
    const deposits = this.transactions
    .filter(tx => tx.type === "deposit").map(tx => tx.amount).join(",");
    return `Deposits: ${deposits}`
  }

  listAllWithdrawals () {
    const withdrawals = this.transactions.filter(tx => tx.type=== "withdraw").map(tx => tx.amount).join(",");
    return `Withdrawals: ${withdrawals}`
  }
}
  const myAccount = new BankAccount();

  function updateBalance() {
      document.getElementById("balanceDisplay").textContent =
        myAccount.checkBalance();
    }

    function handleDeposit() {
      const amount = Number(document.getElementById("amountInput").value);
      const result = myAccount.deposit(amount);
      document.getElementById("output").textContent = result;
      updateBalance();
    }

    function handleWithdraw() {
      const amount = Number(document.getElementById("amountInput").value);
      const result = myAccount.withdraw(amount);
      document.getElementById("output").textContent = result;
      updateBalance();
    }

    function showDeposits() {
      document.getElementById("output").textContent =
        myAccount.listAllDeposits();
    }

    function showWithdrawals() {
      document.getElementById("output").textContent =
        myAccount.listAllWithdrawals();
    }

    updateBalance();