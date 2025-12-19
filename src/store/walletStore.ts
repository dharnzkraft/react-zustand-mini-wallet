
import { create } from "zustand";
import accountsData from "../data/accounts.json";
import transactionsData from "../data/transactions.json";
import type { Account, Transaction } from "../types/wallet";

type WalletState = {
  accounts: Account[];
  transactions: Transaction[];
  transfer: (from: string, to: string, amount: number) => void;
};

export const useWalletStore = create<WalletState>((set, get) => ({
  accounts: accountsData as Account[],
  transactions: transactionsData as Transaction[],

  transfer: (from, to, amount) => {
    const { accounts, transactions } = get();

    if (from === to) {
      throw new Error("Same account");
    }

    const fromAcc = accounts.find(a => a.id === from);
    const toAcc = accounts.find(a => a.id === to);

    if (!fromAcc || !toAcc) {
      throw new Error("Account not found");
    }

    if (fromAcc.balance < amount) {
      throw new Error("Insufficient balance");
    }

    const updatedAccounts = accounts.map(acc => {
      if (acc.id === from) {
        return { ...acc, balance: acc.balance - amount };
      }
      if (acc.id === to) {
        return { ...acc, balance: acc.balance + amount };
      }
      return acc;
    });

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().split("T")[0],
      merchant: "Internal Transfer",
      category: "Transfer",
      amount: -amount,
      balance: updatedAccounts.find(a => a.id === from)!.balance
    };

    set({
      accounts: updatedAccounts,
      transactions: [newTransaction, ...transactions]
    });
  }
}));
