# 实时数据监控大屏系统

一个功能完整的实时数据监控大屏系统，支持多维度业务数据可视化。

## 技术栈

### 后端
- **Node.js** - 服务器运行环境
- **Express** - Web 应用框架
- **WebSocket (ws)** - 实时数据推送
- **CORS** - 跨域资源共享

### 前端
- **React 18** - 前端框架
- **ECharts** - 数据可视化图表库
- **echarts-for-react** - React 封装的 ECharts 组件

## 项目结构

```
Real-time-data-monitoring-large-screen-system/
├── server/                      # 后端服务
│   ├── index.js                # Express 服务入口
│   ├── dataGenerator.js        # 数据生成模块
│   └── package.json            # 后端依赖配置
├── client/                      # 前端应用
│   ├── public/
│   │   └── index.html          # HTML 入口文件
│   ├── src/
│   │   ├── components/         # React 组件
│   │   │   ├── Layout.js       # 主布局组件
│   │   │   ├── Layout.css      # 布局样式
│   │   │   ├── Header.js       # 顶部标题栏
│   │   │   ├── Header.css      # 标题栏样式
│   │   │   ├── AlertIndicator.js    # 告警指示器
│   │   │   ├── AlertIndicator.css   # 告警样式
│   │   │   ├── ConnectionStatus.js  # 连接状态显示
│   │   │   ├── ConnectionStatus.css # 连接状态样式
│   │   │   ├── RealTimeChart.js     # 实时折线图
│   │   │   ├── HeatmapChart.js      # 热力图
│   │   │   ├── GeoDistributionChart.js # 地理分布图
│   │   │   ├── SankeyChart.js       # 桑基图
│   │   │   ├── GaugeChart.js        # 仪表盘
│   │   │   ├── WordCloudChart.js    # 词云
│   │   │   ├── ChartStyles.css      # 图表通用样式
│   │   │   ├── DataDrillModal.js    # 数据下钻模态框
│   │   │   └── DataDrillModal.css   # 模态框样式
│   │   ├── hooks/
│   │   │   └── useWebSocket.js      # WebSocket 自定义钩子
│   │   ├── App.js              # 主应用组件
│   │   ├── App.css             # 应用样式
│   │   ├── index.js            # React 入口文件
│   │   └── index.css           # 全局样式
│   └── package.json            # 前端依赖配置
└── README.md                   # 项目说明文档
```

## 功能特性

### 数据可视化图表
1. **实时折线图** - 展示订单量和用户活跃度的实时趋势
2. **热力图** - 展示一周内不同时段的热度分布
3. **地理分布图** - 展示各地区的数据分布情况
4. **桑基图** - 展示用户转化路径和流量
5. **仪表盘** - 实时显示 CPU 和内存使用率
6. **词云** - 展示热门关键词的热度分布

### 核心功能
- **实时数据推送** - 通过 WebSocket 每秒2次推送最新数据
- **数据下钻** - 点击任意图表可查看详细数据表格
- **自适应布局** - 自动适配 1920x1080 和 3840x2160 分辨率
- **数据告警** - 当错误率 > 5% 或 CPU > 80% 时触发视觉告警

### 模拟数据维度
- 订单量（按渠道、地区、用户类型分类）
- 用户活跃度（新用户、活跃用户、页面浏览、跳出率）
- 服务器负载（CPU、内存、磁盘、网络）
- 错误率（按错误类型统计）

## 安装步骤

### 环境要求
- Node.js 14.x 或更高版本
- npm 或 yarn 包管理器

### 后端安装
```bash
# 进入后端目录
cd server

# 安装依赖
npm install
```

### 前端安装
```bash
# 进入前端目录
cd client

# 安装依赖
npm install
```

## 启动步骤

### 启动后端服务
```bash
cd server

# 开发模式（使用 nodemon 自动重启）
npm run dev

# 或生产模式
npm start
```

后端服务将在 `http://localhost:3001` 启动，WebSocket 服务同时运行。

### 启动前端应用
```bash
cd client

# 开发模式
npm start
```

前端应用将在 `http://localhost:3000` 启动，并自动打开浏览器。

## 快速启动（推荐）

打开两个终端窗口：

**终端1 - 后端服务：**
```bash
cd server && npm install && npm start
```

**终端2 - 前端应用：**
```bash
cd client && npm install && npm start
```

## API 接口

### HTTP 接口
- `GET /health` - 健康检查接口
- `GET /initial-data` - 获取初始数据

### WebSocket 接口
- 连接地址：`ws://localhost:3001`
- 数据推送频率：每2秒一次

#### 数据格式
```javascript
{
  type: 'update',           // 消息类型：initial 或 update
  timestamp: '2024-01-01T00:00:00.000Z',
  metrics: {
    totalOrders: 12345,     // 总订单量
    activeUsers: 6789,       // 活跃用户数
    cpuUsage: 45.2,          // CPU 使用率
    errorRate: 2.3           // 错误率
  },
  charts: {
    // 各类图表数据
  },
  detailed: {
    // 详细数据（用于数据下钻）
  },
  alerts: {
    errorRate: false,        // 错误率告警
    cpu: false               // CPU 告警
  }
}
```

## 自定义配置

### 后端配置
在 `server/index.js` 中可以修改以下配置：
- `PORT` - 服务端口（默认 3001）
- 数据推送间隔（默认 2000ms）

在 `server/dataGenerator.js` 中可以修改：
- 数据生成规则
- 模拟数据范围
- 地区和渠道配置

### 前端配置
在 `client/src/App.js` 中可以修改：
- WebSocket 连接地址

在各图表组件中可以修改：
- 图表样式和配色
- 数据展示格式

## 注意事项

1. **地理分布图**：当前使用简化的地理配置，实际项目中建议引入 `echarts/china` 地图数据
2. **词云**：当前使用散点图模拟词云效果，实际项目中建议安装 `echarts-wordcloud` 扩展
3. **数据模拟**：后端使用随机数据生成，实际项目中应替换为真实数据源
4. **生产环境**：部署到生产环境时，建议：
   - 使用 HTTPS 和 WSS 协议
   - 配置合适的 CORS 策略
   - 添加身份验证机制
   - 配置适当的错误处理和日志记录

## 浏览器兼容性

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 许可协议

MIT License
