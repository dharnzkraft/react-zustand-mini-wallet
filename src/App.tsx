import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";

function App() {
  const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
      <div className="min-h-screen w-full bg-gray-100">
        <header className="sticky top-0 z-50 bg-white shadow">
          <div className="w-full px-4 py-3 flex items-center justify-between">
            <h1 className="text-lg font-bold dark:text-black">Mini-Wallet</h1>
            <nav className="flex gap-4 text-sm">
              <Link className="bg-white text-black py-2 px-5 rounded-2xl text-center inline-block shadow-md hover:bg-black hover:text-white hover:border-white" to="/">Dashboard</Link>
              <Link className=" bg-black text-white py-2 px-5 rounded-2xl text-center inline-block shadow-md hover:bg-white hover:border hover:text-black hover:border-black" to="/transfer">Transfer</Link>
            </nav>
          </div>
        </header>

        <main className="w-full px-4 py-6">
          {children}
        </main>
      </div>
    );
  };

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transfer" element={<Transfer />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
