import React from 'react';
import './ConnectionStatus.css';

const ConnectionStatus = ({ isConnected, error }) => {
  return (
    <div className="connection-status">
      <div className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
        <span className="status-dot"></span>
        <span className="status-text">
          {isConnected ? '已连接' : '连接中...'}
        </span>
      </div>
      {error && (
        <div className="error-message">
          <span className="error-icon">❌</span>
          <span className="error-text">{error.message}</span>
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;
