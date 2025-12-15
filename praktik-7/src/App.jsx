import React from 'react';
import BasicFetchingDemo from './components/BasicFetchingDemo';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo';
import CRUDOperationsDemo from './components/CRUDOperationsDemo';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Praktikum 7 - Data Fetching & CRUD Operations</h1>
      
      <div className="demo-section">
        <BasicFetchingDemo />
      </div>
      
      <div className="demo-section">
        <AdvancedFetchingDemo />
      </div>
      
      <div className="demo-section">
        <CRUDOperationsDemo />
      </div>
    </div>
  );
}

export default App;