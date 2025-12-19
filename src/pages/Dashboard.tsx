import { useMemo, useState } from "react";
import { useWalletStore } from "../store/walletStore";
import TransactionList from "../components/TransactionList";
import Filters from "../components/Filters";

const Dashboard = () => {
    const { transactions, accounts } = useWalletStore();

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const filteredTransactions = useMemo(() => {
        return transactions.filter(tx => {
            const matchesSearch =
                tx.merchant.toLowerCase().includes(search.toLowerCase());

            const matchesCategory =
                category === "All" || tx.category === category;

            const matchesFromDate =
                !fromDate || new Date(tx.date) >= new Date(fromDate);

            const matchesToDate =
                !toDate || new Date(tx.date) <= new Date(toDate);

            return (
                matchesSearch &&
                matchesCategory &&
                matchesFromDate &&
                matchesToDate
            );
        });
    }, [transactions, search, category, fromDate, toDate]);

    return (

        <main className="w-full ">
            <header className=" rounded-lg shadow p-4">
                <h1 className="text-2xl font-bold text-center dark:text-black"> Dashboard</h1>
                <p className="text-center dark:text-black " >
                    Wallet Balance:{" "}
                    <strong>
                        ₦
                        {accounts
                            .reduce((sum, acc) => sum + acc.balance, 0)
                            .toFixed(2)}
                    </strong>
                </p>
            </header>

            <Filters
                search={search}
                onSearchChange={setSearch}
                category={category}
                onCategoryChange={setCategory}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
            />

            <TransactionList transactions={filteredTransactions} />
        </main>


    );
};

export default Dashboard;
