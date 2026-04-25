import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import './ChartStyles.css';

const SankeyChart = ({ data, onDrillDown }) => {
  const option = useMemo(() => {
    if (!data || !data.nodes || !data.links) {
      return {
        title: { text: '暂无数据', left: 'center', top: 'center', textStyle: { color: '#4fc3f7' } }
      };
    }

    const colorList = [
      '#4fc3f7',
      '#66bb6a',
      '#ffa940',
      '#ff4d4f',
      '#b37feb',
      '#36cfc9',
      '#ff85c0'
    ];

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
          if (params.dataType === 'edge') {
            return `${params.data.source} → ${params.data.target}<br/>流量: ${params.data.value}`;
          }
          return `${params.name}<br/>流量: ${params.value}`;
        }
      },
      series: [
        {
          type: 'sankey',
          layout: 'none',
          emphasis: {
            focus: 'adjacency'
          },
          data: data.nodes.map((node, index) => ({
            ...node,
            itemStyle: {
              color: colorList[index % colorList.length]
            }
          })),
          links: data.links.map((link, index) => ({
            ...link,
            lineStyle: {
              color: 'source',
              curveness: 0.5,
              opacity: 0.3
            }
          })),
          label: {
            color: '#fff',
            fontSize: 12
          },
          itemStyle: {
            borderWidth: 1,
            borderColor: '#333'
          },
          lineStyle: {
            curveness: 0.5
          },
          top: '10%',
          bottom: '10%',
          left: '15%',
          right: '15%'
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

export default SankeyChart;
