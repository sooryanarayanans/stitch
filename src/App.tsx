import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { Settings } from './pages/Settings';
import { Reports } from './pages/Reports';
import { AddTransaction } from './pages/AddTransaction';
import { FriendDetail } from './pages/FriendDetail';
import { TransactionList } from './pages/TransactionList';
import { TransactionDetail } from './pages/TransactionDetail';
import { TransactionDetailAlt } from './pages/TransactionDetailAlt';
import { MonthlyInsights } from './pages/MonthlyInsights';
import { PinAuth } from './pages/PinAuth';
import { BudgetManagement } from './pages/BudgetManagement';
import { MyAccounts } from './pages/MyAccounts';
import { People } from './pages/People';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/add" element={<AddTransaction />} />
        <Route path="/friends" element={<FriendDetail />} />
        <Route path="/transactions" element={<TransactionList />} />
        <Route path="/transaction/:id" element={<TransactionDetail />} />
        <Route path="/transaction-alt/:id" element={<TransactionDetailAlt />} />
        <Route path="/insights" element={<MonthlyInsights />} />
        <Route path="/auth" element={<PinAuth />} />
        <Route path="/budget" element={<BudgetManagement />} />
        <Route path="/accounts" element={<MyAccounts />} />
        <Route path="/people" element={<People />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;