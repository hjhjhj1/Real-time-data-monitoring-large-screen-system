import React from 'react';
import './DataDrillModal.css';

const DataDrillModal = ({ isOpen, onClose, type, data, title }) => {
  if (!isOpen) return null;

  const renderEmptyState = (message) => (
    <div className="empty-state">
      <div className="empty-icon">📊</div>
      <div className="empty-message">{message}</div>
      <div className="empty-hint">数据正在加载中，请稍后再试</div>
    </div>
  );

  const renderTable = () => {
    switch (type) {
      case 'realtime':
        return renderRealtimeTable();
      case 'heatmap':
        return renderHeatmapTable();
      case 'geo':
        return renderGeoTable();
      case 'sankey':
        return renderSankeyTable();
      case 'gauge':
        return renderGaugeTable();
      case 'wordcloud':
        return renderWordcloudTable();
      default:
        return <p>暂无详细数据</p>;
    }
  };

  const renderRealtimeTable = () => {
    const recentOrders = data?.recentOrders || [];
    const recentUsers = data?.recentUsers || [];

    const hasOrders = Array.isArray(recentOrders) && recentOrders.length > 0;
    const hasUsers = Array.isArray(recentUsers) && recentUsers.length > 0;

    if (!hasOrders && !hasUsers) {
      return renderEmptyState('暂无实时数据，正在等待服务器推送...');
    }

    return (
      <div className="tables-container">
        {hasOrders ? (
          <div className="table-section">
            <h3>最近订单</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>订单号</th>
                    <th>渠道</th>
                    <th>金额</th>
                    <th>用户类型</th>
                    <th>地区</th>
                    <th>状态</th>
                    <th>时间</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, index) => (
                    <tr key={index}>
                      <td>{order.id || '-'}</td>
                      <td>{order.channel || '-'}</td>
                      <td>¥{order.amount?.toFixed(2) || '0.00'}</td>
                      <td>{order.userType || '-'}</td>
                      <td>{order.region || '-'}</td>
                      <td className={order.status === '成功' ? 'status-success' : 'status-failed'}>
                        {order.status || '-'}
                      </td>
                      <td>{order.timestamp ? new Date(order.timestamp).toLocaleString('zh-CN') : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="table-section">
            <h3>最近订单</h3>
            {renderEmptyState('暂无订单数据')}
          </div>
        )}

        {hasUsers && (
          <div className="table-section">
            <h3>用户活跃度</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>时间</th>
                    <th>新用户</th>
                    <th>活跃用户</th>
                    <th>页面浏览</th>
                    <th>跳出率</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user, index) => (
                    <tr key={index}>
                      <td>{user.timestamp ? new Date(user.timestamp).toLocaleString('zh-CN') : '-'}</td>
                      <td>{user.newUsers ?? '-'}</td>
                      <td>{user.activeUsers ?? '-'}</td>
                      <td>{user.pageViews ?? '-'}</td>
                      <td>{user.bounceRate != null ? `${user.bounceRate.toFixed(1)}%` : '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderHeatmapTable = () => {
    const recentServer = data?.recentServer || [];
    const hasData = Array.isArray(recentServer) && recentServer.length > 0;

    if (!hasData) {
      return renderEmptyState('暂无服务器监控数据');
    }

    return (
      <div className="tables-container">
        <div className="table-section">
          <h3>服务器监控历史</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>时间</th>
                  <th>CPU使用率</th>
                  <th>内存使用率</th>
                  <th>磁盘使用率</th>
                  <th>网络入</th>
                  <th>网络出</th>
                </tr>
              </thead>
              <tbody>
                {recentServer.map((server, index) => (
                  <tr key={index}>
                    <td>{server.timestamp ? new Date(server.timestamp).toLocaleString('zh-CN') : '-'}</td>
                    <td className={server.cpuUsage > 80 ? 'status-failed' : ''}>
                      {server.cpuUsage != null ? `${server.cpuUsage.toFixed(1)}%` : '-'}
                    </td>
                    <td>{server.memoryUsage != null ? `${server.memoryUsage.toFixed(1)}%` : '-'}</td>
                    <td>{server.diskUsage != null ? `${server.diskUsage.toFixed(1)}%` : '-'}</td>
                    <td>{server.networkIn != null ? `${server.networkIn} KB/s` : '-'}</td>
                    <td>{server.networkOut != null ? `${server.networkOut} KB/s` : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderGeoTable = () => {
    const recentOrders = data?.recentOrders || [];
    const hasOrders = Array.isArray(recentOrders) && recentOrders.length > 0;

    if (!hasOrders) {
      return (
        <div className="tables-container">
          <div className="table-section">
            <h3>地区订单统计</h3>
            {renderEmptyState('暂无订单数据，无法统计地区分布')}
          </div>
        </div>
      );
    }

    const regionStats = {};
    
    recentOrders.forEach(order => {
      if (!order.region) return;
      if (!regionStats[order.region]) {
        regionStats[order.region] = { count: 0, totalAmount: 0, success: 0, failed: 0 };
      }
      regionStats[order.region].count++;
      regionStats[order.region].totalAmount += order.amount || 0;
      if (order.status === '成功') {
        regionStats[order.region].success++;
      } else {
        regionStats[order.region].failed++;
      }
    });

    const regionData = Object.entries(regionStats).map(([region, stats]) => ({
      region,
      ...stats
    })).sort((a, b) => b.count - a.count);

    const hasStats = regionData.length > 0;

    return (
      <div className="tables-container">
        <div className="table-section">
          <h3>地区订单统计（共 {recentOrders.length} 条订单）</h3>
          {hasStats ? (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>排名</th>
                    <th>地区</th>
                    <th>订单数</th>
                    <th>总金额</th>
                    <th>成功</th>
                    <th>失败</th>
                    <th>成功率</th>
                  </tr>
                </thead>
                <tbody>
                  {regionData.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <span className={`rank-badge rank-${index < 3 ? index + 1 : 'other'}`}>
                          {index + 1}
                        </span>
                      </td>
                      <td><strong>{item.region}</strong></td>
                      <td>{item.count}</td>
                      <td>¥{item.totalAmount?.toFixed(2) || '0.00'}</td>
                      <td className="status-success">{item.success}</td>
                      <td className={item.failed > 0 ? 'status-failed' : ''}>{item.failed}</td>
                      <td className={item.count > 0 && (item.success / item.count) >= 0.9 ? 'status-success' : ''}>
                        {item.count > 0 ? `${((item.success / item.count) * 100).toFixed(1)}%` : '0%'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            renderEmptyState('暂无地区统计数据')
          )}
        </div>
      </div>
    );
  };

  const renderSankeyTable = () => {
    const recentOrders = data?.recentOrders || [];
    const hasOrders = Array.isArray(recentOrders) && recentOrders.length > 0;

    if (!hasOrders) {
      return (
        <div className="tables-container">
          <div className="table-section">
            <h3>渠道转化统计</h3>
            {renderEmptyState('暂无订单数据，无法统计渠道转化')}
          </div>
        </div>
      );
    }

    const channelStats = {};
    
    recentOrders.forEach(order => {
      if (!order.channel) return;
      if (!channelStats[order.channel]) {
        channelStats[order.channel] = { count: 0, totalAmount: 0, success: 0, failed: 0 };
      }
      channelStats[order.channel].count++;
      channelStats[order.channel].totalAmount += order.amount || 0;
      if (order.status === '成功') {
        channelStats[order.channel].success++;
      } else {
        channelStats[order.channel].failed++;
      }
    });

    const channelData = Object.entries(channelStats).map(([channel, stats]) => ({
      channel,
      ...stats
    })).sort((a, b) => b.count - a.count);

    const hasStats = channelData.length > 0;

    return (
      <div className="tables-container">
        <div className="table-section">
          <h3>渠道转化统计（共 {recentOrders.length} 条订单）</h3>
          {hasStats ? (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>排名</th>
                    <th>渠道</th>
                    <th>订单数</th>
                    <th>占比</th>
                    <th>总金额</th>
                    <th>成功</th>
                    <th>失败</th>
                    <th>成功率</th>
                  </tr>
                </thead>
                <tbody>
                  {channelData.map((item, index) => {
                    const totalOrders = recentOrders.length;
                    const percentage = totalOrders > 0 ? (item.count / totalOrders) * 100 : 0;
                    return (
                      <tr key={index}>
                        <td>
                          <span className={`rank-badge rank-${index < 3 ? index + 1 : 'other'}`}>
                            {index + 1}
                          </span>
                        </td>
                        <td><strong>{item.channel}</strong></td>
                        <td>{item.count}</td>
                        <td>{percentage.toFixed(1)}%</td>
                        <td>¥{item.totalAmount?.toFixed(2) || '0.00'}</td>
                        <td className="status-success">{item.success}</td>
                        <td className={item.failed > 0 ? 'status-failed' : ''}>{item.failed}</td>
                        <td className={item.count > 0 && (item.success / item.count) >= 0.9 ? 'status-success' : ''}>
                          {item.count > 0 ? `${((item.success / item.count) * 100).toFixed(1)}%` : '0%'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            renderEmptyState('暂无渠道统计数据')
          )}
        </div>
      </div>
    );
  };

  const renderGaugeTable = () => {
    const recentServer = data?.recentServer || [];
    const hasData = Array.isArray(recentServer) && recentServer.length > 0;

    if (!hasData) {
      return renderEmptyState('暂无服务器性能数据');
    }

    return (
      <div className="tables-container">
        <div className="table-section">
          <h3>服务器性能指标</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>时间</th>
                  <th>CPU使用率</th>
                  <th>内存使用率</th>
                  <th>磁盘使用率</th>
                  <th>网络入</th>
                  <th>网络出</th>
                </tr>
              </thead>
              <tbody>
                {recentServer.map((server, index) => (
                  <tr key={index}>
                    <td>{server.timestamp ? new Date(server.timestamp).toLocaleString('zh-CN') : '-'}</td>
                    <td className={server.cpuUsage > 80 ? 'status-failed' : ''}>
                      {server.cpuUsage != null ? `${server.cpuUsage.toFixed(1)}%` : '-'}
                    </td>
                    <td>{server.memoryUsage != null ? `${server.memoryUsage.toFixed(1)}%` : '-'}</td>
                    <td>{server.diskUsage != null ? `${server.diskUsage.toFixed(1)}%` : '-'}</td>
                    <td>{server.networkIn != null ? `${server.networkIn} KB/s` : '-'}</td>
                    <td>{server.networkOut != null ? `${server.networkOut} KB/s` : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderWordcloudTable = () => {
    const recentOrders = data?.recentOrders || [];
    const recentErrors = data?.recentErrors || [];

    const hasOrders = Array.isArray(recentOrders) && recentOrders.length > 0;
    const hasErrors = Array.isArray(recentErrors) && recentErrors.length > 0;

    if (!hasOrders && !hasErrors) {
      return renderEmptyState('暂无关键词相关数据');
    }

    return (
      <div className="tables-container">
        {hasOrders ? (
          <div className="table-section">
            <h3>关键词相关订单（共 {recentOrders.length} 条）</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>订单号</th>
                    <th>渠道</th>
                    <th>金额</th>
                    <th>地区</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.slice(0, 15).map((order, index) => (
                    <tr key={index}>
                      <td>{order.id || '-'}</td>
                      <td>{order.channel || '-'}</td>
                      <td>¥{order.amount?.toFixed(2) || '0.00'}</td>
                      <td>{order.region || '-'}</td>
                      <td className={order.status === '成功' ? 'status-success' : 'status-failed'}>
                        {order.status || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="table-section">
            <h3>关键词相关订单</h3>
            {renderEmptyState('暂无订单数据')}
          </div>
        )}

        {hasErrors ? (
          <div className="table-section">
            <h3>最近错误记录</h3>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>时间</th>
                    <th>错误率</th>
                    <th>总错误数</th>
                    <th>错误类型分布</th>
                  </tr>
                </thead>
                <tbody>
                  {recentErrors.map((error, index) => (
                    <tr key={index}>
                      <td>{error.timestamp ? new Date(error.timestamp).toLocaleString('zh-CN') : '-'}</td>
                      <td className={error.rate > 5 ? 'status-failed' : ''}>
                        {error.rate != null ? `${error.rate.toFixed(2)}%` : '-'}
                      </td>
                      <td>{error.total ?? '-'}</td>
                      <td>
                        {error.byType && error.byType.length > 0 ? (
                          error.byType.map((type, idx) => (
                            <span key={idx} className="error-type">
                              {type.type}: {type.count}
                            </span>
                          ))
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title || '数据详情'}</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">
          {renderTable()}
        </div>
      </div>
    </div>
  );
};

export default DataDrillModal;
