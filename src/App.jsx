import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import EquipmentList from './pages/EquipmentList';
import MachineDetail from './pages/MachineDetail';
import Maintenance from './pages/Maintenance';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="equipment" element={<EquipmentList />} />
          <Route path="equipment/:id" element={<MachineDetail />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="settings" element={<div className="text-white">Settings</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
