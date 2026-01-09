import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip, ResponsiveContainer } from 'recharts';

const RadarChartComponent = ({ data, title }) => {
  if (!data || data.length === 0) {
    return <div className="chart-container">No data available for radar chart</div>;
  }

  // For radar chart, we expect data in format:
  // [{ subject: 'Math', A: 120, B: 110 }, { subject: 'Science', A: 98, B: 130 }, ...]
  
  const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'];
  
  // Get all keys except the subject/category key (usually first key)
  const keys = Object.keys(data[0]).filter((key, index) => index !== 0);
  const subjectKey = Object.keys(data[0])[0];

  return (
    <div className="chart-container">
      <h3 className="chart-title">{title || 'Radar Chart'}</h3>
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey={subjectKey} />
          <PolarRadiusAxis />
          <Tooltip />
          <Legend />
          {keys.map((key, index) => (
            <Radar
              key={key}
              name={key}
              dataKey={key}
              stroke={colors[index % colors.length]}
              fill={colors[index % colors.length]}
              fillOpacity={0.6}
            />
          ))}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChartComponent;