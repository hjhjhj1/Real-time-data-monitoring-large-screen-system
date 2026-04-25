import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import './ChartStyles.css';

const GaugeChart = ({ data, alerts, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data || !data.current) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

    const cpuUsage = data.current.cpuUsage || 0;
    const memoryUsage = data.current.memoryUsage || 0;
    const isCpuAlert = alerts?.cpu || cpuUsage > 80;

    return {
      backgroundColor: 'transparent',
      series: [
        {
          type: 'gauge',
          startAngle: 225,
          endAngle: -45,
          min: 0,
          max: 100,
          splitNumber: 10,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: isCpuAlert ? '#ff4d4f' : '#66bb6a' },
                { offset: 0.7, color: isCpuAlert ? '#ff4d4f' : '#ffa940' },
                { offset: 1, color: '#ff4d4f' }
              ]
            }
          },
          progress: {
            show: true,
            width: 18
          },
          pointer: {
            show: false
          },
          axisLine: {
            lineStyle: {
              width: 18,
              color: [
                [0.3, 'rgba(102, 187, 106, 0.3)'],
                [0.7, 'rgba(255, 169, 64, 0.3)'],
                [1, 'rgba(255, 77, 79, 0.3)']
              ]
            }
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: false
          },
          axisLabel: {
            show: false
          },
          title: {
            show: true,
            offsetCenter: [0, '70%'],
            color: '#b0bec5',
            fontSize: 14,
            formatter: 'CPU 使用率'
          },
          detail: {
            valueAnimation: true,
            width: '60%',
            lineHeight: 40,
            borderRadius: 8,
            offsetCenter: [0, '30%'],
            fontSize: 24,
            fontWeight: 'bold',
            formatter: '{value}%',
            color: isCpuAlert ? '#ff4d4f' : '#4fc3f7'
          },
          data: [
            {
              value: cpuUsage,
              name: 'CPU'
            }
          ]
        },
        {
          type: 'gauge',
          center: ['25%', '80%'],
          radius: '40%',
          startAngle: 225,
          endAngle: -45,
          min: 0,
          max: 100,
          splitNumber: 10,
          itemStyle: {
            color: memoryUsage > 80 ? '#ff4d4f' : '#66bb6a'
          },
          progress: {
            show: true,
            width: 10
          },
          pointer: {
            show: false
          },
          axisLine: {
            lineStyle: {
              width: 10,
              color: [[1, 'rgba(79, 195, 247, 0.2)']]
            }
          },
          axisTick: {
            show: false
          },
          splitLine: {
            show: false
          },
          axisLabel: {
            show: false
          },
          title: {
            show: true,
            offsetCenter: [0, '80%'],
            color: '#b0bec5',
            fontSize: 11,
            formatter: '内存'
          },
          detail: {
            valueAnimation: true,
            offsetCenter: [0, '30%'],
            fontSize: 16,
            fontWeight: 'bold',
            formatter: '{value}%',
            color: memoryUsage > 80 ? '#ff4d4f' : '#4fc3f7'
          },
          data: [
            {
              value: memoryUsage,
              name: '内存'
            }
          ]
        }
      ]
    };
  }, [data, alerts]);

  const onEvents = {
    click: (params) => {
      if (onDrillDown) {
        onDrillDown(params);
      }
    }
  };

  return (
    <div className="chart-wrapper">
      <ReactECharts 
        option={option} 
        style={{ height: '100%', width: '100%' }}
        onEvents={onEvents}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
};

export default GaugeChart;
