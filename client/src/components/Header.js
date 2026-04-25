import React from 'react';
import './Header.css';

const Header = ({ metrics }) => {
  const currentTime = new Date().toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <header className="header-container">
      <div className="header-decoration header-decoration-left"></div>
      <div className="header-content">
        <div className="header-left">
          <div className="system-title">
            <span className="title-icon">📊</span>
            <h1>实时数据监控大屏系统</h1>
          </div>
          <div className="system-time">
            <span>当前时间: {currentTime}</span>
          </div>
        </div>
        
        <div className="header-metrics">
          <div className="metric-item">
            <div className="metric-label">总订单量</div>
            <div className="metric-value">
              {metrics?.totalOrders?.toLocaleString() || '0'}
            </div>
          </div>
          
          <div className="metric-item">
            <div className="metric-label">活跃用户数</div>
            <div className="metric-value">
              {metrics?.activeUsers?.toLocaleString() || '0'}
            </div>
          </div>
          
          <div className="metric-item">
            <div className="metric-label">CPU 使用率</div>
            <div className={`metric-value ${metrics?.cpuUsage > 80 ? 'alert' : ''}`}>
              {metrics?.cpuUsage?.toFixed(1) || '0.0'}%
            </div>
          </div>
          
          <div className="metric-item">
            <div className="metric-label">错误率</div>
            <div className={`metric-value ${metrics?.errorRate > 5 ? 'alert' : ''}`}>
              {metrics?.errorRate?.toFixed(2) || '0.00'}%
            </div>
          </div>
        </div>
      </div>
      <div className="header-decoration header-decoration-right"></div>
    </header>
  );
};

export default Header;
