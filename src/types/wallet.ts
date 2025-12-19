export type Account = {
  id: string;
  name: string;
  balance: number;
};

export type Transaction = {
  id: string;
  date: string;
  merchant: string;
  category: string;
  amount: number;
  balance: number;
};
