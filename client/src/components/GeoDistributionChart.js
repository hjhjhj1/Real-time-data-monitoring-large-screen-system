import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import './ChartStyles.css';

const GeoDistributionChart = ({ data, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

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
          return `${params.name}<br/>热度: ${params.value[2] || 0}`;
        }
      },
      visualMap: {
        min: minValue,
        max: maxValue,
        calculable: true,
        inRange: {
          color: ['#50a3ba', '#eac736', '#d94e5d']
        },
        textStyle: {
          color: '#b0bec5'
        },
        left: '5%',
        bottom: '5%'
      },
      geo: {
        map: 'china',
        roam: false,
        zoom: 1.2,
        label: {
          emphasis: {
            show: false
          }
        },
        itemStyle: {
          normal: {
            areaColor: 'rgba(79, 195, 247, 0.1)',
            borderColor: 'rgba(79, 195, 247, 0.5)'
          },
          emphasis: {
            areaColor: 'rgba(79, 195, 247, 0.3)'
          }
        },
        center: [104, 35],
        aspectScale: 0.75
      },
      series: [
        {
          name: '地理分布',
          type: 'scatter',
          coordinateSystem: 'geo',
          data: data.map(item => ({
            name: item.name,
            value: item.value,
            itemStyle: {
              color: item.value[2] > maxValue * 0.7 ? '#ff4d4f' : 
                     item.value[2] > maxValue * 0.4 ? '#ffa940' : '#4fc3f7'
            }
          })),
          symbolSize: (val) => {
            const size = (val[2] - minValue) / (maxValue - minValue + 1) * 15 + 8;
            return size;
          },
          label: {
            show: true,
            formatter: '{b}',
            position: 'right',
            color: '#fff',
            fontSize: 10
          },
          emphasis: {
            label: {
              show: true
            }
          }
        },
        {
          name: 'Top 5',
          type: 'effectScatter',
          coordinateSystem: 'geo',
          data: data
            .sort((a, b) => b.value[2] - a.value[2])
            .slice(0, 3)
            .map(item => ({
              name: item.name,
              value: item.value
            })),
          symbolSize: (val) => {
            const size = (val[2] - minValue) / (maxValue - minValue + 1) * 20 + 10;
            return size;
          },
          showEffectOn: 'render',
          rippleEffect: {
            brushType: 'stroke',
            scale: 4,
            period: 3
          },
          itemStyle: {
            color: '#ff4d4f',
            shadowBlur: 10,
            shadowColor: '#ff4d4f'
          },
          emphasis: {
            scale: 1.5
          },
          zlevel: 1
        }
      ]
    };
  }, [data]);

  // 注册中国地图（如果echarts没有内置）
  // 注意：这里简化处理，实际项目中需要引入 china.js 或者使用自定义 geoJSON
  // 为了演示，我们使用简化的配置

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
