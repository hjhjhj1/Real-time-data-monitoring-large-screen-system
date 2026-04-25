import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import './ChartStyles.css';

const WordCloudChart = ({ data, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

    const maxValue = Math.max(...data.map(item => item.value || 0));
    const minValue = Math.min(...data.map(item => item.value || 0));

    // 由于 echarts 没有内置 wordCloud 系列，我们使用自定义的散点图模拟词云
    // 实际项目中建议使用 echarts-wordcloud 扩展
    
    const colors = [
      '#4fc3f7',
      '#66bb6a',
      '#ffa940',
      '#ff4d4f',
      '#b37feb',
      '#36cfc9',
      '#ff85c0',
      '#ffc53d'
    ];

    // 计算每个词的字体大小
    const calculateSize = (value) => {
      if (maxValue === minValue) return 20;
      const ratio = (value - minValue) / (maxValue - minValue);
      return Math.floor(ratio * 20 + 12);
    };

    // 计算每个词的位置（简单的圆形分布）
    const calculatePosition = (index, total) => {
      const angle = (index / total) * Math.PI * 2;
      const radius = 30 + (index % 3) * 15;
      return [
        50 + Math.cos(angle) * radius,
        50 + Math.sin(angle) * radius
      ];
    };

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
          return `${params.name}<br/>热度: ${params.value}`;
        }
      },
      series: [
        {
          type: 'scatter',
          coordinateSystem: 'cartesian2d',
          hoverAnimation: true,
          data: data.map((item, index) => {
            const size = calculateSize(item.value);
            const position = calculatePosition(index, data.length);
            return {
              name: item.name,
              value: item.value,
              xAxis: position[0],
              yAxis: position[1],
              symbolSize: size,
              label: {
                show: true,
                formatter: item.name,
                fontSize: size,
                fontWeight: 'bold',
                color: colors[index % colors.length],
                position: 'inside'
              },
              itemStyle: {
                color: 'transparent'
              }
            };
          }),
          emphasis: {
            itemStyle: {
              shadowBlur: 20,
              shadowColor: 'rgba(79, 195, 247, 0.5)'
            }
          }
        }
      ],
      xAxis: {
        type: 'value',
        min: 0,
        max: 100,
        show: false
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        show: false
      },
      grid: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
      }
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

export default WordCloudChart;
