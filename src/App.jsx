import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Accounts from "./pages/Accounts";
import Transactions from "./pages/Transactions";
import Transfer from "./pages/Transfer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route
          path="/accounts"
          element={<Accounts />}
        />

        <Route
          path="/transactions"
          element={<Transactions />}
        />

        <Route
          path="/transfer"
          element={<Transfer />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;