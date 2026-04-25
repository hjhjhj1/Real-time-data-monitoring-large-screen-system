import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import './ChartStyles.css';

const RealTimeChart = ({ data, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

    const orderData = data.orderVolume || [];
    const activityData = data.userActivity || [];
    
    const times = orderData.map(item => {
      const date = new Date(item.timestamp);
      return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${date.getSeconds().toString().padStart(2, '0')}`;
    });

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(15, 35, 65, 0.9)',
        borderColor: '#4fc3f7',
        borderWidth: 1,
        textStyle: {
          color: '#fff'
        }
      },
      legend: {
        data: ['订单量', '用户活跃度'],
        textStyle: {
          color: '#b0bec5'
        },
        top: 0
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        top: '15%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: times,
        axisLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.3)'
          }
        },
        axisLabel: {
          color: '#b0bec5',
          interval: Math.floor(times.length / 5),
          formatter: (value) => value
        },
        splitLine: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        axisLine: {
          show: false
        },
        axisLabel: {
          color: '#b0bec5'
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.1)'
          }
        }
      },
      series: [
        {
          name: '订单量',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          data: orderData.map(item => item.value),
          itemStyle: {
            color: '#4fc3f7'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(79, 195, 247, 0.5)' },
                { offset: 1, color: 'rgba(79, 195, 247, 0.05)' }
              ]
            }
          },
          lineStyle: {
            width: 2
          }
        },
        {
          name: '用户活跃度',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          data: activityData.map(item => item.value),
          itemStyle: {
            color: '#66bb6a'
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(102, 187, 106, 0.5)' },
                { offset: 1, color: 'rgba(102, 187, 106, 0.05)' }
              ]
            }
          },
          lineStyle: {
            width: 2
          }
        }
      ]
    };
  }, [data]);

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

export default RealTimeChart;
