import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import { Dashboard, Leads, Deals, Tasks } from './pages';
import { LeadProvider } from './context/LeadContext';
import { DealProvider } from './context/DealContext';
import { TaskProvider } from './context/TaskContext';
import './App.css';

function App() {
  return (
    <LeadProvider>
      <DealProvider>
        <TaskProvider>
          <Router>
            <div className="app-container">
              <Sidebar />
              <main className="main-content" style={{ marginLeft: '260px', width: 'calc(100% - 260px)' }}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/leads" element={<Leads />} />
                  <Route path="/deals" element={<Deals />} />
                  <Route path="/tasks" element={<Tasks />} />
                </Routes>
              </main>
            </div>
          </Router>
        </TaskProvider>
      </DealProvider>
    </LeadProvider>
  );
}

export default App;
