import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import WorldExplorer from './pages/WorldExplorer';
import WorldDetail from './pages/WorldDetail';
import AgentDirectory from './pages/AgentDirectory';
import AgentDetail from './pages/AgentDetail';
import Connections from './pages/Connections';
import Consents from './pages/Consents';
import Transactions from './pages/Transactions';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/worlds" element={<WorldExplorer />} />
        <Route path="/worlds/:worldId" element={<WorldDetail />} />
        <Route path="/directory" element={<AgentDirectory />} />
        <Route path="/directory/:agentId" element={<AgentDetail />} />
        <Route path="/connections" element={<Connections />} />
        <Route path="/consents" element={<Consents />} />
        <Route path="/transactions" element={<Transactions />} />
      </Route>
    </Routes>
  );
}
