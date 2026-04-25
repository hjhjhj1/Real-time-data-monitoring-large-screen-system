const regionData = [
  { name: '北京', geo: [116.46, 39.92] },
  { name: '上海', geo: [121.48, 31.22] },
  { name: '广州', geo: [113.23, 23.16] },
  { name: '深圳', geo: [114.07, 22.62] },
  { name: '杭州', geo: [120.19, 30.26] },
  { name: '成都', geo: [104.06, 30.67] },
  { name: '武汉', geo: [114.31, 30.52] },
  { name: '西安', geo: [108.95, 34.27] },
  { name: '南京', geo: [118.78, 32.04] },
  { name: '重庆', geo: [106.54, 29.59] }
];

const categories = {
  orderChannels: ['官网', '移动端', '第三方平台', '小程序'],
  userGroups: ['新用户', '活跃用户', '流失用户', 'VIP用户'],
  errorTypes: ['网络错误', '服务器错误', '数据库错误', '前端错误', '超时错误'],
  keywords: ['促销', '折扣', '新品', '限时', '满减', '秒杀', '推荐', '热门', '精选', '优惠']
};

let historicalData = {
  orderVolume: [],
  userActivity: [],
  serverLoad: [],
  errorRate: []
};

let currentMetrics = {
  totalOrders: 0,
  activeUsers: 0,
  cpuUsage: 0,
  errorRate: 0
};

let detailedData = {
  orders: [],
  users: [],
  serverMetrics: [],
  errors: []
};

function generateTimestamp() {
  return new Date().toISOString();
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomFloat(min, max, decimals = 2) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function initializeHistoricalData() {
  const now = Date.now();
  for (let i = 59; i >= 0; i--) {
    const timestamp = new Date(now - i * 2000).toISOString();
    
    historicalData.orderVolume.push({
      timestamp,
      value: getRandomInt(50, 200)
    });
    
    historicalData.userActivity.push({
      timestamp,
      value: getRandomInt(100, 500)
    });
    
    historicalData.serverLoad.push({
      timestamp,
      cpu: getRandomFloat(30, 70),
      memory: getRandomFloat(40, 80)
    });
    
    historicalData.errorRate.push({
      timestamp,
      value: getRandomFloat(0.1, 4)
    });
  }
  
  currentMetrics = {
    totalOrders: getRandomInt(1000, 5000),
    activeUsers: getRandomInt(500, 2000),
    cpuUsage: getRandomFloat(30, 70),
    errorRate: getRandomFloat(0.1, 4)
  };
}

function generateOrderData() {
  const order = {
    id: `ORD${Date.now()}${getRandomInt(1000, 9999)}`,
    channel: categories.orderChannels[getRandomInt(0, 3)],
    amount: getRandomFloat(10, 1000),
    userType: categories.userGroups[getRandomInt(0, 3)],
    region: regionData[getRandomInt(0, 9)].name,
    timestamp: generateTimestamp(),
    status: Math.random() > 0.05 ? '成功' : '失败'
  };
  
  if (detailedData.orders.length >= 100) {
    detailedData.orders.shift();
  }
  detailedData.orders.push(order);
  
  return order;
}

function generateUserActivityData() {
  const activity = {
    timestamp: generateTimestamp(),
    newUsers: getRandomInt(5, 20),
    activeUsers: getRandomInt(50, 200),
    pageViews: getRandomInt(200, 800),
    bounceRate: getRandomFloat(10, 30)
  };
  
  if (detailedData.users.length >= 50) {
    detailedData.users.shift();
  }
  detailedData.users.push(activity);
  
  return activity;
}

function generateServerMetrics() {
  // 偶尔生成超过80%的CPU使用率用于测试告警
  const cpu = Math.random() > 0.9 ? getRandomFloat(81, 95) : getRandomFloat(30, 70);
  
  const metrics = {
    timestamp: generateTimestamp(),
    cpuUsage: cpu,
    memoryUsage: getRandomFloat(40, 80),
    diskUsage: getRandomFloat(20, 60),
    networkIn: getRandomInt(100, 500),
    networkOut: getRandomInt(200, 1000)
  };
  
  if (detailedData.serverMetrics.length >= 50) {
    detailedData.serverMetrics.shift();
  }
  detailedData.serverMetrics.push(metrics);
  
  currentMetrics.cpuUsage = metrics.cpuUsage;
  
  return metrics;
}

function generateErrorData() {
  // 偶尔生成超过5%的错误率用于测试告警
  const errorRate = Math.random() > 0.92 ? getRandomFloat(6, 15) : getRandomFloat(0.1, 4);
  
  const errors = {
    timestamp: generateTimestamp(),
    rate: errorRate,
    total: getRandomInt(1, 20),
    byType: categories.errorTypes.map(type => ({
      type,
      count: getRandomInt(0, 10)
    }))
  };
  
  if (detailedData.errors.length >= 30) {
    detailedData.errors.shift();
  }
  detailedData.errors.push(errors);
  
  currentMetrics.errorRate = errorRate;
  
  return errors;
}

function generateGeoDistribution() {
  return regionData.map(region => ({
    name: region.name,
    value: [region.geo[0], region.geo[1], getRandomInt(50, 500)]
  }));
}

function generateSankeyData() {
  return {
    nodes: [
      { name: '网站访问' },
      { name: '商品浏览' },
      { name: '加入购物车' },
      { name: '订单创建' },
      { name: '支付完成' },
      { name: '订单取消' },
      { name: '支付失败' }
    ],
    links: [
      { source: '网站访问', target: '商品浏览', value: getRandomInt(600, 1000) },
      { source: '商品浏览', target: '加入购物车', value: getRandomInt(300, 600) },
      { source: '加入购物车', target: '订单创建', value: getRandomInt(200, 400) },
      { source: '订单创建', target: '支付完成', value: getRandomInt(150, 350) },
      { source: '订单创建', target: '订单取消', value: getRandomInt(20, 50) },
      { source: '支付完成', target: '支付失败', value: getRandomInt(5, 20) }
    ]
  };
}

function generateWordCloud() {
  return categories.keywords.map(keyword => ({
    name: keyword,
    value: getRandomInt(10, 100)
  }));
}

function generateHeatmapData() {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  
  const data = [];
  days.forEach((day, dayIndex) => {
    hours.forEach(hour => {
      data.push([hour, dayIndex, getRandomInt(0, 100)]);
    });
  });
  
  return {
    data,
    hours,
    days
  };
}

function generateData() {
  const timestamp = generateTimestamp();
  
  const orderVolume = getRandomInt(50, 200);
  const userActivity = getRandomInt(100, 500);
  const serverMetrics = generateServerMetrics();
  const errorData = generateErrorData();
  
  for (let i = 0; i < Math.min(orderVolume, 10); i++) {
    generateOrderData();
  }
  generateUserActivityData();
  
  historicalData.orderVolume.push({ timestamp, value: orderVolume });
  historicalData.userActivity.push({ timestamp, value: userActivity });
  historicalData.serverLoad.push({ 
    timestamp, 
    cpu: serverMetrics.cpuUsage, 
    memory: serverMetrics.memoryUsage 
  });
  historicalData.errorRate.push({ timestamp, value: errorData.rate });
  
  // 保持历史数据在60个点以内
  if (historicalData.orderVolume.length > 60) {
    historicalData.orderVolume.shift();
    historicalData.userActivity.shift();
    historicalData.serverLoad.shift();
    historicalData.errorRate.shift();
  }
  
  currentMetrics.totalOrders += orderVolume;
  currentMetrics.activeUsers = userActivity;
  
  return {
    type: 'update',
    timestamp,
    metrics: { ...currentMetrics },
    charts: {
      realtime: {
        orderVolume: historicalData.orderVolume,
        userActivity: historicalData.userActivity
      },
      serverLoad: {
        history: historicalData.serverLoad,
        current: serverMetrics
      },
      errorRate: {
        history: historicalData.errorRate,
        current: errorData
      },
      geoDistribution: generateGeoDistribution(),
      sankey: generateSankeyData(),
      wordCloud: generateWordCloud(),
      heatmap: generateHeatmapData()
    },
    detailed: {
      recentOrders: detailedData.orders.slice(-10),
      recentUsers: detailedData.users.slice(-10),
      recentServer: detailedData.serverMetrics.slice(-10),
      recentErrors: detailedData.errors.slice(-10)
    },
    alerts: {
      errorRate: errorData.rate > 5,
      cpu: serverMetrics.cpuUsage > 80
    }
  };
}

function getInitialData() {
  if (historicalData.orderVolume.length === 0) {
    initializeHistoricalData();
  }
  
  return {
    type: 'initial',
    timestamp: generateTimestamp(),
    metrics: { ...currentMetrics },
    charts: {
      realtime: {
        orderVolume: historicalData.orderVolume,
        userActivity: historicalData.userActivity
      },
      serverLoad: {
        history: historicalData.serverLoad,
        current: {
          cpuUsage: currentMetrics.cpuUsage,
          memoryUsage: getRandomFloat(40, 80),
          diskUsage: getRandomFloat(20, 60),
          networkIn: getRandomInt(100, 500),
          networkOut: getRandomInt(200, 1000)
        }
      },
      errorRate: {
        history: historicalData.errorRate,
        current: {
          rate: currentMetrics.errorRate,
          total: getRandomInt(1, 20),
          byType: categories.errorTypes.map(type => ({
            type,
            count: getRandomInt(0, 10)
          }))
        }
      },
      geoDistribution: generateGeoDistribution(),
      sankey: generateSankeyData(),
      wordCloud: generateWordCloud(),
      heatmap: generateHeatmapData()
    },
    detailed: {
      recentOrders: detailedData.orders.slice(-10),
      recentUsers: detailedData.users.slice(-10),
      recentServer: detailedData.serverMetrics.slice(-10),
      recentErrors: detailedData.errors.slice(-10)
    },
    alerts: {
      errorRate: currentMetrics.errorRate > 5,
      cpu: currentMetrics.cpuUsage > 80
    }
  };
}

initializeHistoricalData();

module.exports = {
  generateData,
  getInitialData,
  generateOrderData,
  generateUserActivityData,
  generateServerMetrics,
  generateErrorData
};
