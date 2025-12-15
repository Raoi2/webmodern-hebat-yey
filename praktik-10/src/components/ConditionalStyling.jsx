import React, { useState } from 'react';

function ConditionalStyling() {
  const [status, setStatus] = useState('idle');
  const [isActive, setIsActive] = useState(false);

  const getStatusClasses = () => {
    const baseClasses = "px-4 py-2 rounded font-semibold transition-colors mr-2";

    switch (status) {
      case 'success':
        return `${baseClasses} bg-green-500 text-white hover:bg-green-600`;
      case 'error':
        return `${baseClasses} bg-red-500 text-white hover:bg-red-600`;
      case 'loading':
        return `${baseClasses} bg-yellow-500 text-white hover:bg-yellow-600`;
      default:
        return `${baseClasses} bg-gray-500 text-white hover:bg-gray-600`;
    }
  };

  const getBoxStyle = () => ({
    padding: '15px',
    borderRadius: '6px',
    backgroundColor: isActive ? '#d4edda' : '#f8f9fa',
    border: isActive ? '2px solid #28a745' : '1px solid #dee2e6',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    marginTop: '10px'
  });

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Status Buttons:</h3>
        <button
          className={getStatusClasses()}
          onClick={() => setStatus('success')}
        >
          Success
        </button>
        <button
          className={getStatusClasses()}
          onClick={() => setStatus('error')}
        >
          Error
        </button>
        <button
          className={getStatusClasses()}
          onClick={() => setStatus('loading')}
        >
          Loading
        </button>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-2">Toggle Box:</h3>
        <div
          style={getBoxStyle()}
          onClick={() => setIsActive(!isActive)}
        >
          <p>Click me to toggle active state</p>
          <p>Current: {isActive ? 'Active' : 'Inactive'}</p>
        </div>
      </div>
    </div>
  );
}

export default ConditionalStyling;