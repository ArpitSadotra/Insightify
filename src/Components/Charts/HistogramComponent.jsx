import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const HistogramComponent = ({ data, columnName, title, bins = 10 }) => {
  if (!data || data.length === 0) {
    return <div className="chart-container">No data available for histogram</div>;
  }

  // Extract values and filter numeric ones
  const values = data
    .map(row => row[columnName])
    .filter(v => typeof v === 'number' && !isNaN(v));

  if (values.length === 0) {
    return <div className="chart-container">No numeric data available for histogram</div>;
  }

  // Calculate histogram bins
  const min = Math.min(...values);
  const max = Math.max(...values);
  const binWidth = (max - min) / bins;

  const histogram = Array.from({ length: bins }, (_, i) => ({
    range: `${(min + i * binWidth).toFixed(1)}-${(min + (i + 1) * binWidth).toFixed(1)}`,
    frequency: 0,
    binStart: min + i * binWidth
  }));

  // Count frequencies
  values.forEach(value => {
    const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
    histogram[binIndex].frequency++;
  });

  return (
    <div className="chart-container">
      <h3 className="chart-title">{title || `Histogram - ${columnName}`}</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={histogram}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="range" angle={-45} textAnchor="end" height={80} />
          <YAxis label={{ value: 'Frequency', angle: -90, position: 'insideLeft' }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="frequency" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HistogramComponent;