import React, { useState } from 'react';
import './DashboardOverview.css';
import { saveAs } from 'file-saver';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardOverview = ({ notifications, setNotifications }) => {
  DashboardOverview.defaultProps = {
    notifications: [],
    setNotifications: () => {},
    setActiveTab: () => {}
  };
  const [filters, setFilters] = useState({
    dateRange: 'all',
    customStartDate: '',
    customEndDate: ''
  });

  const metrics = {
    totalRevenue: 15000,
    pendingDisputes: (notifications || []).filter(n => n?.type === 'dispute').length + 2,
    pendingEvents: (notifications || []).filter(n => n?.type === 'event_approval').length + 1,
    activeUsers: 120,
  };

  const priorityTasks = [
    {
      id: 2, type: 'dispute', details: { disputeId: 2, reason: 'Event cancelled without refund', event: 'Jazz Festival 2025' },
      status: 'open', submissionDate: '2025-05-10', priority: 'high'
    },
    {
      id: 1, type: 'organizer_approval', details: { organizer: 'Ali Moustapha', email: 'ali.moustapha@gmail.com' },
      status: 'pending', submissionDate: '2025-05-12', priority: 'medium'
    },
    {
      id: 3, type: 'event_approval', details: { event: 'Summer Festival', organizer: 'Imane Chaabani' },
      status: 'pending', submissionDate: '2025-05-05', priority: 'low'
    },
    {
      id: 4, type: 'transaction', details: { participant: 'Amina Ait', event: 'Festival R&B', amount: 100 },
      status: 'failed', submissionDate: '2025-05-05', priority: 'high'
    },
  ];

  const recentActivities = [
    {
      id: 4, actionType: 'dispute_resolved', actor: { type: 'admin', name: 'Oumaima Bimesmaren' },
      details: { disputeId: 3, resolution: 'Partial refund granted (500MAD)' }, timestamp: '2025-05-07T16:00:00Z'
    },
    {
      id: 3, actionType: 'dispute_submitted', actor: { type: 'participant', name: 'Assia Tamai' },
      details: { disputeId: 2, reason: 'Event cancelled without refund' }, timestamp: '2025-05-10T14:00:00Z'
    },
    {
      id: 2, actionType: 'event_created', actor: { type: 'organizer', name: 'Festival R&B' },
      details: { eventTitle: 'Festival of Soul R&B' }, timestamp: '2025-05-01T10:30:00Z'
    },
  ];

  const filterByDateRange = (itemDate, dateRange, customStartDate, customEndDate) => {
    const date = new Date(itemDate);
    const now = new Date();
    switch (dateRange) {
      case 'today':
        return date.toDateString() === now.toDateString();
      case 'week':
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        return date >= startOfWeek;
      case 'month':
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
      case 'custom':
        if (!customStartDate || !customEndDate) return true;
        const start = new Date(customStartDate);
        const end = new Date(customEndDate);
        end.setHours(23, 59, 59, 999);
        return date >= start && date <= end;
      default:
        return true;
    }
  };

  const filteredTasks = (priorityTasks || [])
    .filter(t => filterByDateRange(t.submissionDate, filters.dateRange, filters.customStartDate, filters.customEndDate))
    .sort((a, b) => {
      const priorityOrder = { high: 1, medium: 2, low: 3 };
      return priorityOrder[a.priority] !== priorityOrder[b.priority]
        ? priorityOrder[a.priority] - priorityOrder[b.priority]
        : new Date(b.submissionDate) - new Date(a.submissionDate);
    });


  const formatTaskDetails = (task) => {
    switch (task.type) {
      case 'dispute':
        return <><i className="fas fa-exclamation-circle"></i> Dispute #{task.details.disputeId}: {task.details.reason} ({task.details.event})</>;
      case 'organizer_approval':
        return <><i className="fas fa-user-check"></i> Approval: {task.details.organizer} ({task.details.email})</>;
      case 'event_approval':
        return <><i className="fas fa-calendar"></i> Event: {task.details.event} by {task.details.organizer}</>;
      case 'transaction':
        return <><i className="fas fa-credit-card"></i> Failed transaction from {task.details.participant} for {task.details.event} ({task.details.amount}MAD)</>;
      default:
        return 'Unknown task';
    }
  };

  const formatActivityDetails = (action) => {
    switch (action.actionType) {
      case 'dispute_resolved':
        return <><i className="fas fa-check-circle"></i> Dispute #{action.details.disputeId} resolved: "{action.details.resolution}"</>;
      case 'dispute_submitted':
        return <><i className="fas fa-exclamation-circle"></i> Dispute #{action.details.disputeId} submitted: "{action.details.reason}"</>;
      case 'event_created':
        return <><i className="fas fa-plus-circle"></i> Event "{action.details.eventTitle}" created</>;
      default:
        return 'Unknown action';
    }
  };

  const getPriorityClass = (priority) => `priority-${priority}`;


  const exportToCSV = () => {
    const headers = ['ID', 'Type', 'Details', 'Status', 'Priority', 'Submission Date'];
    const rows = filteredTasks.map(task => [
      task.id,
      task.type,
      JSON.stringify(task.details).replace(/"/g, ''),
      task.status,
      task.priority,
      task.submissionDate
    ]);
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'priority_tasks.csv');
  };

  const markNotificationAsRead = (id) => {
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Revenue (MAD)',
      data: [3000, 4500, 2000, 6000, metrics.totalRevenue / 5],
      backgroundColor: 'rgba(233, 30, 99, 0.5)',
      borderColor: 'rgba(233, 30, 99, 1)',
      borderWidth: 1
    }]
  };

  return (
    <div className="dashboard-overview">
      <div className="overview-header">
        <h2>Admin Overview</h2>
        <div className="overview-filters">
          <div className="filter-group">
            <label>Period:</label>
            <select
              value={filters.dateRange}
              onChange={e => setFilters({ ...filters, dateRange: e.target.value })}
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          {filters.dateRange === 'custom' && (
            <div className="filter-group date-range">
              <input
                type="date"
                value={filters.customStartDate}
                onChange={e => setFilters({ ...filters, customStartDate: e.target.value })}
              />
              <span>to</span>
              <input
                type="date"
                value={filters.customEndDate}
                onChange={e => setFilters({ ...filters, customEndDate: e.target.value })}
              />
            </div>
          )}
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card revenue">
          <i className="fas fa-money-bill-wave"></i>
          <h3>Total Revenue</h3>
          <p>{metrics.totalRevenue.toLocaleString('en-US')} MAD</p>
          <a href="/admin/transactions" className="action-btn">View Details</a>
        </div>
        <div className="metric-card disputes">
          <i className="fas fa-exclamation-triangle"></i>
          <h3>Pending Disputes</h3>
          <p>{metrics.pendingDisputes}</p>
          <a href="/admin/disputes" className="action-btn">Resolve Now</a>
        </div>
        <div className="metric-card events">
          <i className="fas fa-calendar-check"></i>
          <h3>Pending Events</h3>
          <p>{metrics.pendingEvents}</p>
          <a href="/admin/events" className="action-btn">Review Events</a>
        </div>
        <div className="metric-card users">
          <i className="fas fa-users"></i>
          <h3>Active Users</h3>
          <p>{metrics.activeUsers}</p>
          <a href="/admin/users" className="action-btn">Manage Users</a>
        </div>
      </div>

      <div className="chart-section">
        <h3>Revenue Trend</h3>
        <div className="chart-container">
          <Bar data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
      </div>

      <div className="tasks-section">
        <div className="section-header">
          <h3>Priority Tasks</h3>
          <div>
            <button className="export-btn" onClick={exportToCSV}>Export CSV</button>
            <span className="badge">{filteredTasks.length}</span>
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Type</th>
                <th>Details</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTasks.map(task => (
                <tr key={`${task.type}-${task.id}`} className={getPriorityClass(task.priority)}>
                  <td>#{task.id}</td>
                  <td>{task.type.replace('_', ' ')}</td>
                  <td>{formatTaskDetails(task)}</td>
                  <td><span className={`status-badge ${task.status}`}>{task.status}</span></td>
                  <td><span className={`priority-badge ${task.priority}`}>{task.priority}</span></td>
                  <td>
                    <a href={
                      task.type === 'dispute' ? '/admin/disputes' :
                      task.type === 'organizer_approval' ? '/admin/organizers' :
                      task.type === 'event_approval' ? '/admin/events' : '/admin/transactions'
                    } className="action-button"  >Go</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="notifications-section">
        <div className="section-header">
          <h3>Notifications</h3>
          <span className="badge">{(notifications || []).filter(n => !n?.read).length}</span>
        </div>
        <div className="notifications-list">
          {notifications?.map(notification => (
                <div key={notification.id} className={`notification-item ${notification.read ? 'read' : ''}`}>   <div className="notification-icon">
                {notification.type === 'new_organizer' && <i className="fas fa-user-tie"></i>}
                {notification.type === 'event_approval' && <i className="fas fa-calendar"></i>}
              </div>
              <div className="notification-content">
                <p>{notification.message}</p>
                <span>{new Date(notification.date).toLocaleString('en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              {!notification.read && (
                <button className="mark-read-btn" onClick={() => markNotificationAsRead(notification.id)}>Mark as Read</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="activity-section">
        <div className="section-header">
          <h3>Recent Activity</h3>
          <a href="/admin/activity" className="view-all">View All</a>
        </div>
        <div className="activity-timeline">
          {recentActivities.map(activity => (
            <div key={activity.id} className="activity-item">
              <div className="activity-icon">
                {activity.actionType === 'dispute_resolved' && <i className="fas fa-check-circle"></i>}
                {activity.actionType === 'dispute_submitted' && <i className="fas fa-exclamation-circle"></i>}
                {activity.actionType === 'event_created' && <i className="fas fa-plus-circle"></i>}
              </div>
              <div className="activity-content">
                <div className="activity-header">
                  <span>{activity.actor.name} ({activity.actor.type})</span>
                  <span>{new Date(activity.timestamp).toLocaleString('en-US', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <p>{formatActivityDetails(activity)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;