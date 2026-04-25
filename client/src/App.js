import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import Layout from './components/Layout';
import { useWebSocket } from './hooks/useWebSocket';

function App() {
  const { data, isConnected, error } = useWebSocket('ws://localhost:3001');
  const [alerts, setAlerts] = useState({ errorRate: false, cpu: false });
  const [screenSize, setScreenSize] = useState('1920x1080');

  useEffect(() => {
    const checkResolution = () => {
      const { innerWidth, innerHeight } = window;
      if (innerWidth >= 3840 && innerHeight >= 2160) {
        setScreenSize('3840x2160');
      } else {
        setScreenSize('1920x1080');
      }
    };

    checkResolution();
    window.addEventListener('resize', checkResolution);
    return () => window.removeEventListener('resize', checkResolution);
  }, []);

  useEffect(() => {
    if (data && data.alerts) {
      setAlerts(data.alerts);
    }
  }, [data]);

  return (
    <div className="App" data-screen={screenSize}>
      <Layout 
        data={data} 
        isConnected={isConnected} 
        error={error}
        alerts={alerts}
        screenSize={screenSize}
      />
    </div>
  );
}

export default App;
