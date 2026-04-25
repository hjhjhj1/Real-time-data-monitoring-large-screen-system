import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import './ChartStyles.css';

const GeoDistributionChart = ({ data, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

    const sortedData = [...data].sort((a, b) => (b.value[2] || 0) - (a.value[2] || 0));
    const maxValue = Math.max(...data.map(item => item.value[2] || 0));
    const minValue = Math.min(...data.map(item => item.value[2] || 0));

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(15, 35, 65, 0.9)',
        borderColor: '#4fc3f7',
        borderWidth: 1,
        textStyle: {
          color: '#fff'
        },
        formatter: (params) => {
          return `${params.name}<br/>订单量: ${params.value}`;
        }
      },
      legend: {
        data: ['城市热度'],
        textStyle: {
          color: '#b0bec5'
        },
        top: 0
      },
      grid: {
        left: '3%',
        right: '15%',
        bottom: '3%',
        top: '15%',
        containLabel: true
      },
      xAxis: {
        type: 'value',
        axisLabel: {
          color: '#b0bec5'
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.3)'
          }
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.1)'
          }
        }
      },
      yAxis: {
        type: 'category',
        data: sortedData.map(item => item.name),
        axisLabel: {
          color: '#b0bec5',
          fontSize: 11
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(79, 195, 247, 0.3)'
          }
        },
        splitLine: {
          show: false
        }
      },
      visualMap: {
        show: true,
        min: minValue,
        max: maxValue,
        left: 'right',
        top: 'center',
        calculable: true,
        inRange: {
          color: ['#50a3ba', '#eac736', '#d94e5d']
        },
        textStyle: {
          color: '#b0bec5'
        }
      },
      series: [
        {
          name: '城市热度',
          type: 'bar',
          data: sortedData.map((item, index) => ({
            name: item.name,
            value: item.value[2] || 0,
            itemStyle: {
              color: item.value[2] > maxValue * 0.7 ? '#ff4d4f' : 
                     item.value[2] > maxValue * 0.4 ? '#ffa940' : '#4fc3f7'
            }
          })),
          label: {
            show: true,
            position: 'right',
            color: '#fff',
            fontSize: 11,
            formatter: '{c}'
          },
          barWidth: '60%',
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(79, 195, 247, 0.5)'
            }
          }
        },
        {
          name: 'Top 3 城市',
          type: 'scatter',
          data: sortedData.slice(0, 3).map((item, index) => ({
            name: item.name,
            value: [item.value[2] || 0, sortedData.length - 1 - index],
            symbolSize: 25,
            itemStyle: {
              color: '#ff4d4f',
              shadowBlur: 15,
              shadowColor: '#ff4d4f'
            },
            label: {
              show: true,
              formatter: `🔥 Top ${index + 1}`,
              position: 'left',
              color: '#ff4d4f',
              fontSize: 10,
              fontWeight: 'bold'
            }
          }))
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

export default GeoDistributionChart;
