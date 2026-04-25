import React from 'react';
import './AlertIndicator.css';

const AlertIndicator = ({ alerts }) => {
  const hasAlerts = alerts?.errorRate || alerts?.cpu;
  
  if (!hasAlerts) return null;
  
  return (
    <div className="alert-indicator">
      {alerts?.errorRate && (
        <div className="alert-item error-rate">
          <span className="alert-icon">⚠️</span>
          <span className="alert-text">错误率过高</span>
        </div>
      )}
      {alerts?.cpu && (
        <div className="alert-item cpu">
          <span className="alert-icon">🔥</span>
          <span className="alert-text">CPU使用率过高</span>
        </div>
      )}
    </div>
  );
};

export default AlertIndicator;
