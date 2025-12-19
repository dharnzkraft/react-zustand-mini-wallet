import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useWalletStore } from "../store/walletStore";

const Transfer = () => {
  const navigate = useNavigate();
  const { accounts, transfer } = useWalletStore();

  const [from, setFrom] = useState(accounts[0]?.id ?? "");
  const [to, setTo] = useState(accounts[1]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateAmount = (value: string) => {
    if (!/^\d+(\.\d{1,2})?$/.test(value)) {
      return "Amount must be a positive number with max 2 decimals.";
    }
    if (Number(value) <= 0) {
      return "Amount must be greater than zero.";
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const validationError = validateAmount(amount);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      transfer(from, to, Number(amount));
      navigate("/");
    } catch (err) {
      setError("Insufficient balance or invalid transfer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-xl font-bold mb-4">Transfer Money</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex flex-col gap-1 text-sm">
            From Account
            <select
              className="border rounded px-3 py-2"
              value={from}
              onChange={e => setFrom(e.target.value)}
              disabled={loading}
              required
            >
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>
                  {acc.name} (₦{acc.balance.toFixed(2)})
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            To Account
            <select
              className="border rounded px-3 py-2"
              value={to}
              onChange={e => setTo(e.target.value)}
              disabled={loading}
              required
            >
              {accounts
                .filter(acc => acc.id !== from)
                .map(acc => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name}
                  </option>
                ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-sm">
            Amount
            <input
              type="text"
              inputMode="decimal"
              className="border rounded px-3 py-2"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0.00"
              disabled={loading}
              required
            />
          </label>

          {error && (
            <p role="alert" className="text-red-600 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded disabled:opacity-50"
          >
            {loading ? "Processing..." : "Transfer"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default Transfer;
