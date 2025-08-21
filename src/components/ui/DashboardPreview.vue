<template>
  <div class="dashboard-preview">
    <!-- Header Stats -->
    <div class="dashboard-header">
      <div class="header-stats">
        <div class="stat-card">
          <div class="stat-value">{{ projectHealth }}</div>
          <div class="stat-label">Project Health</div>
          <div class="stat-trend positive">+5 from last week</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">{{ completionRate }}%</div>
          <div class="stat-label">Completion Rate</div>
          <div class="stat-trend positive">+12% this month</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${{ budgetSaved }}K</div>
          <div class="stat-label">Budget Saved</div>
          <div class="stat-trend positive">AI optimized</div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="dashboard-main">
      <!-- AI Insights Panel -->
      <div class="insights-panel">
        <div class="panel-header">
          <h3>🤖 AI Insights</h3>
          <span class="live-indicator">Live</span>
        </div>
        <div class="insights-list">
          <div 
            v-for="insight in insights" 
            :key="insight.id"
            class="insight-item"
            :class="insight.type"
          >
            <div class="insight-icon">{{ insight.icon }}</div>
            <div class="insight-content">
              <div class="insight-title">{{ insight.title }}</div>
              <div class="insight-description">{{ insight.description }}</div>
            </div>
            <div class="insight-confidence">{{ insight.confidence }}%</div>
          </div>
        </div>
      </div>

      <!-- Project Timeline -->
      <div class="timeline-panel">
        <div class="panel-header">
          <h3>📊 Project Timeline</h3>
          <select class="timeline-filter">
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
          </select>
        </div>
        <div class="timeline-chart">
          <div class="timeline-bars">
            <div v-for="(bar, index) in timelineData" :key="index" class="timeline-bar"
              :style="{ height: bar.value + 'px', backgroundColor: bar.color }"
            >
              <span class="bar-label">{{ bar.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DashboardPreview',
  data() {
    return {
      projectHealth: 85,
      completionRate: 75,
      budgetSaved: 20,
      insights: [
        { id: 1, type: 'positive', icon: '👍', title: 'Task Efficiency', description: 'AI suggests optimizing task assignments.', confidence: 95 },
        { id: 2, type: 'warning', icon: '⚠️', title: 'Risk Alert', description: 'Potential delay in feature X.', confidence: 80 },
        { id: 3, type: 'info', icon: 'ℹ️', title: 'Resource Allocation', description: 'Consider reallocating resources to high-impact tasks.', confidence: 90 }
      ],
      timelineData: [
        { label: 'Week 1', value: 50, color: '#0ea5e9' },
        { label: 'Week 2', value: 70, color: '#0284c7' },
        { label: 'Week 3', value: 30, color: '#0369a1' },
        { label: 'Week 4', value: 90, color: '#0c4a6e' }
      ]
    }
  }
}
</script>
<style scoped>
.dashboard-preview {
  font-family: var(--font-family);
  padding: 20px;
}
.dashboard-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}
.header-stats {
  display: flex;
  gap: 20px;
}
.stat-card {
  background: var(--primary-50);
  border-radius: 8px;
  padding: 15px;
  flex: 1;
  text-align: center;
}
.stat-value {
  font-size: var(--font-size-2xl);
  font-weight: 600;
}
.stat-label {
  font-size: var(--font-size-sm);
  color: var(--gray-600);
}
.stat-trend {
  font-size: var(--font-size-xs);
  color: var(--success-500);
}
.insights-panel {
  background: var(--gray-50);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}
.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.insights-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.insight-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 6px;
  background: var(--gray-100);
}
.insight-item.positive {
  border-left: 4px solid var(--success-500);
}
.insight-item.warning {
  border-left: 4px solid var(--warning-500);
}
.insight-item.info {
  border-left: 4px solid var(--error-500);
}
.insight-icon {
  font-size: 1.5rem;
  margin-right: 10px;
}
.insight-content {
  flex: 1;
}
.insight-title {
  font-weight: 600;
}
.insight-description {
  color: var(--gray-600);
}
.insight-confidence {
  font-weight: 600;
  color: var(--gray-500);
}
.timeline-panel {
  background: var(--gray-50);
  border-radius: 8px;
  padding: 20px;
  min-height: 200px;
}
.timeline-chart {
  margin-top: 15px;
}
.timeline-bars {
   display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: .5rem;
}
.timeline-bar {
  flex: 1;
  position: relative;
  display: flex;
  align-items: end;
}
.bar-label {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  font-size: var(--font-size-xs);
  color: var(--gray-600);
}
.timeline-filter {
  padding: 5px;
  border-radius: 4px;
  border: 1px solid var(--gray-300);
  background: var(--white);
  font-size: var(--font-size-sm);
  color: var(--gray-700);
  cursor: pointer;
  transition: background 0.2s ease;
  width: 150px;
  margin-left: auto;
}
.timeline-filter:hover {
  background: var(--gray-100);
}
@media screen and (max-width: 768px) {
  .dashboard-header {
    flex-direction: column;
  }
  .header-stats {
    flex-direction: column;
    gap: 10px;
  }
  .stat-card {
    width: 100%;
  }
  .insights-panel, .timeline-panel {
    margin-bottom: 15px;
  }
  .timeline-filter {
    width: 100%;
    margin-top: 10px;
  }
  .insight-item {
    flex-direction: column;
    align-items: flex-start;
  }
  .insight-icon {
    margin-bottom: 5px;
  }
  .insight-confidence {
    margin-top: 5px;
  }
  .insight-content {
    width: 100%;
  }
  .insight-title {
    font-size: var(--font-size-base);
  }
  .insight-description {
    font-size: var(--font-size-sm);
  }
  .insight-confidence {
    font-size: var(--font-size-xs);
  }
  .panel-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .panel-header h3 {
    margin-bottom: 10px;
  }
  .panel-header .live-indicator {
    font-size: var(--font-size-xs);
    color: var(--success-500);
    background: var(--success-100);
    padding: 2px 6px;
    border-radius: 4px;
  }
  .insights-list {
    flex-direction: column;
  }
  .insight-item {
    flex-direction: column;
    align-items: flex-start;
  }
  .insight-icon {
    margin-bottom: 5px;
  }
  .insight-confidence {
    margin-top: 5px;
  }
  .insight-content {
    width: 100%;
  }
  .insight-title {
    font-size: var(--font-size-base);
  }
  .insight-description {
    font-size: var(--font-size-sm);
  }
  .insight-confidence {
    font-size: var(--font-size-xs);
  }
  .timeline-filter {
    width: 100%;
    margin-top: 10px;
  }
  .dashboard-preview {
    padding: 10px;
  }
  .dashboard-header {
    margin-bottom: 15px;
  }
  .header-stats {
    flex-direction: column;
    gap: 10px;
  }
  .stat-card {
    width: 100%;
  }
  .stat-value {
    font-size: var(--font-size-lg);
  }
  .stat-label {
    font-size: var(--font-size-xs);
  }
  .stat-trend {
    font-size: var(--font-size-xs);
  }
  .insights-panel {
    margin-bottom: 15px;
  }
  .panel-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .panel-header h3 {
    margin-bottom: 10px;
  }
  .panel-header .live-indicator {
    font-size: var(--font-size-xs);
    color: var(--success-500);
    background: var(--success-100);
    padding: 2px 6px;
    border-radius: 4px;
  }
  .insights-list {
    flex-direction: column;
  }
  .insight-item {
    flex-direction: column;
    align-items: flex-start;
  }
  .insight-icon {
    margin-bottom: 5px;
  }
  .insight-confidence {
    margin-top: 5px;
  }
  .insight-content {
    width: 100%;
  }
  .insight-title {
    font-size: var(--font-size-base);
  }
  .insight-description {
    font-size: var(--font-size-sm);
  }
  .insight-confidence {
    font-size: var(--font-size-xs);
  }
  .timeline-panel {
    margin-bottom: 15px;
    min-height: 150px;
  }
  .timeline-chart {
    margin-top: 15px;
  }
  .timeline-bars {
    gap: 1rem;
  }
  .timeline-bar {
    width: 100%;
    margin-bottom: 10px;
  }
  .bar-label {
    bottom: -40px;
  }
  .timeline-filter {
    width: 100%;
    margin-top: 10px;
  }
}
</style>