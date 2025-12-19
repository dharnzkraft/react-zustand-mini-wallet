import type { Transaction } from "../types/wallet";

type Props = {
  transactions: Transaction[];
};

const TransactionList = ({ transactions }: Props) => {
  if (!transactions.length) {
    return <p className="dark:text-black" >No transactions found.</p>;
  }

  return (
    <section aria-label="Transactions">
      <table width="100%" cellPadding={8}>
        <thead className="dark:text-black" >
          <tr>
            <th align="left">Date</th>
            <th align="left">Merchant</th>
            <th align="left">Category</th>
            <th align="right">Amount</th>
            <th align="right">Balance</th>
          </tr>
        </thead>
        <tbody className="dark:text-black" >
          {transactions.map(tx => (
            <tr key={tx.id}>
              <td>{tx.date}</td>
              <td>{tx.merchant}</td>
              <td>{tx.category}</td>
              <td
                align="right"
                style={{ color: tx.amount < 0 ? "red" : "green" }}
              >
                {tx.amount < 0 ? "-" : "+"}₦{Math.abs(tx.amount).toFixed(2)}
              </td>
              <td align="right">₦{tx.balance.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default TransactionList;
