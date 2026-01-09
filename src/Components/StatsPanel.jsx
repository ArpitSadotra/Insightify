import { useState } from 'react';

const StatsPanel = ({ stats }) => {
  const [selectedColumn, setSelectedColumn] = useState('');

  if (!stats || Object.keys(stats).length === 0) {
    return <div className="stats-panel">No statistics available</div>;
  }

  // Set default selected column if not set
  const columns = Object.keys(stats);
  const currentColumn = selectedColumn || columns[0];
  const columnStats = stats[currentColumn];

  const formatValue = (value) => {
    if (value === null || value === undefined) return 'N/A';
    if (typeof value === 'number') return value.toFixed(2);
    if (Array.isArray(value)) return value.map(v => v.toFixed(2)).join(', ');
    return value;
  };

  return (
    <div className="stats-panel">
      <h2>Statistical Analysis</h2>
      
      <div className="column-selector">
        <label htmlFor="column-select">Select Column:</label>
        <select 
          id="column-select"
          value={currentColumn}
          onChange={(e) => setSelectedColumn(e.target.value)}
          className="column-dropdown"
        >
          {columns.map(column => (
            <option key={column} value={column}>{column}</option>
          ))}
        </select>
      </div>

      <div className="column-stats">
        <h3>{currentColumn}</h3>
        
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">Count:</span>
            <span className="stat-value">{columnStats.count}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Mean:</span>
            <span className="stat-value">{formatValue(columnStats.mean)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Median:</span>
            <span className="stat-value">{formatValue(columnStats.median)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Mode:</span>
            <span className="stat-value">{formatValue(columnStats.mode)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Std Dev:</span>
            <span className="stat-value">{formatValue(columnStats.stdDev)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Variance:</span>
            <span className="stat-value">{formatValue(columnStats.variance)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Min:</span>
            <span className="stat-value">{formatValue(columnStats.min)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Max:</span>
            <span className="stat-value">{formatValue(columnStats.max)}</span>
          </div>
          
          <div className="stat-item">
            <span className="stat-label">Range:</span>
            <span className="stat-value">{formatValue(columnStats.range)}</span>
          </div>
          
          {columnStats.quartiles && (
            <>
              <div className="stat-item">
                <span className="stat-label">Q1:</span>
                <span className="stat-value">{formatValue(columnStats.quartiles.q1)}</span>
              </div>
              
              <div className="stat-item">
                <span className="stat-label">Q2:</span>
                <span className="stat-value">{formatValue(columnStats.quartiles.q2)}</span>
              </div>
              
              <div className="stat-item">
                <span className="stat-label">Q3:</span>
                <span className="stat-value">{formatValue(columnStats.quartiles.q3)}</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;