import React, { useState } from 'react';
import './Layout.css';
import Header from './Header';
import RealTimeChart from './RealTimeChart';
import HeatmapChart from './HeatmapChart';
import GeoDistributionChart from './GeoDistributionChart';
import SankeyChart from './SankeyChart';
import GaugeChart from './GaugeChart';
import WordCloudChart from './WordCloudChart';
import AlertIndicator from './AlertIndicator';
import ConnectionStatus from './ConnectionStatus';
import DataDrillModal from './DataDrillModal';

const Layout = ({ data, isConnected, error, alerts, screenSize }) => {
  const [drillModal, setDrillModal] = useState({
    isOpen: false,
    type: null,
    data: null,
    title: ''
  });

  const handleDrillDown = (type, data, title) => {
    setDrillModal({
      isOpen: true,
      type,
      data,
      title
    });
  };

  const closeDrillModal = () => {
    setDrillModal({
      isOpen: false,
      type: null,
      data: null,
      title: ''
    });
  };

  if (!data) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="spinner"></div>
          <p>正在连接到数据服务器...</p>
        </div>
      </div>
    );
  }

  const { metrics, charts, detailed } = data;

  return (
    <div className="layout-container" data-screen={screenSize}>
      <ConnectionStatus isConnected={isConnected} error={error} />
      <AlertIndicator alerts={alerts} />
      <Header metrics={metrics} />
      
      <div className="main-content">
        <div className="left-panel">
          <div className="chart-card">
            <h3 className="chart-title">实时数据趋势</h3>
            <RealTimeChart 
              data={charts.realtime} 
              onDrillDown={(data) => handleDrillDown('realtime', detailed, '实时数据详情')}
            />
          </div>
          
          <div className="chart-card">
            <h3 className="chart-title">热力分布</h3>
            <HeatmapChart 
              data={charts.heatmap} 
              onDrillDown={(data) => handleDrillDown('heatmap', detailed, '热力分布详情')}
            />
          </div>
        </div>
        
        <div className="center-panel">
          <div className="chart-card">
            <h3 className="chart-title">用户转化路径</h3>
            <SankeyChart 
              data={charts.sankey} 
              onDrillDown={(data) => handleDrillDown('sankey', detailed, '转化路径详情')}
            />
          </div>
          
          <div className="chart-card">
            <h3 className="chart-title">地理分布图</h3>
            <GeoDistributionChart 
              data={charts.geoDistribution} 
              onDrillDown={(data) => handleDrillDown('geo', detailed, '地理分布详情')}
            />
          </div>
        </div>
        
        <div className="right-panel">
          <div className="chart-card">
            <h3 className="chart-title">服务器负载</h3>
            <GaugeChart 
              data={charts.serverLoad} 
              alerts={alerts}
              onDrillDown={(data) => handleDrillDown('gauge', detailed, '服务器负载详情')}
            />
          </div>
          
          <div className="chart-card">
            <h3 className="chart-title">关键词云</h3>
            <WordCloudChart 
              data={charts.wordCloud} 
              onDrillDown={(data) => handleDrillDown('wordcloud', detailed, '关键词详情')}
            />
          </div>
          
          <div className="chart-card">
            <h3 className="chart-title">错误率监控</h3>
            <div className="error-rate-display">
              <div className={`error-value ${alerts.errorRate ? 'alert' : ''}`}>
                {charts.errorRate?.current?.rate?.toFixed(2) || '0.00'}%
              </div>
              <div className="error-detail">
                <p>总错误数: {charts.errorRate?.current?.total || 0}</p>
                {charts.errorRate?.current?.byType?.map((item, index) => (
                  <p key={index}>{item.type}: {item.count}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <DataDrillModal 
        isOpen={drillModal.isOpen}
        onClose={closeDrillModal}
        type={drillModal.type}
        data={drillModal.data}
        title={drillModal.title}
      />
    </div>
  );
};

export default Layout;
