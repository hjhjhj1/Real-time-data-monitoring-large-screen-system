import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import './ChartStyles.css';

const HeatmapChart = ({ data, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data || !data.data) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

    const hours = data.hours || [];
    const days = data.days || [];
    const heatmapData = data.data || [];

    return {
      backgroundColor: 'transparent',
      tooltip: {
        position: 'top',
        backgroundColor: 'rgba(15, 35, 65, 0.9)',
        borderColor: '#4fc3f7',
        borderWidth: 1,
        textStyle: {
          color: '#fff'
        },
        formatter: (params) => {
          return `${days[params.data[1]]} ${hours[params.data[0]]}时<br/>热度: ${params.data[2]}`;
        }
      },
      grid: {
        left: '5%',
        right: '5%',
        bottom: '15%',
        top: '10%'
      },
      xAxis: {
        type: 'category',
        data: hours,
        splitArea: {
          show: true
        },
        axisLabel: {
          color: '#b0bec5',
          formatter: (value) => `${value}时`
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.3)'
          }
        }
      },
      yAxis: {
        type: 'category',
        data: days,
        splitArea: {
          show: true
        },
        axisLabel: {
          color: '#b0bec5'
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.3)'
          }
        }
      },
      visualMap: {
        min: 0,
        max: 100,
        calculable: true,
        orient: 'horizontal',
        left: 'center',
        bottom: '2%',
        inRange: {
          color: ['#50a3ba', '#eac736', '#d94e5d']
        },
        textStyle: {
          color: '#b0bec5'
        }
      },
      series: [
        {
          name: '热度分布',
          type: 'heatmap',
          data: heatmapData,
          label: {
            show: false
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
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

export default HeatmapChart;
