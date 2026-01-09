import { useState } from 'react';
import FileUpload from '../Components/FileUpload';
import DataPreview from '../Components/DataPreview';
import StatsPanel from '../Components/StatsPanel';
import BarChartComponent from '../Components/Charts/BarChartComponent';
import LineChartComponent from '../Components/Charts/LineChartComponent';
import AreaChartComponent from '../Components/Charts/AreaChartComponent';
import HistogramComponent from '../Components/Charts/HistogramComponent';
import RadarChartComponent from '../Components/Charts/RadarChartComponent';
import HeatmapComponent from '../Components/Charts/HeatmapComponent';
import { parseFile, getNumericColumns } from '../Utils/ParseFiles';
import { calculateAllStats } from '../Utils/Statistics';
import { calculateCorrelationMatrix } from '../Utils/Correlation';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [headers, setHeaders] = useState([]);
  const [numericColumns, setNumericColumns] = useState([]);
  const [stats, setStats] = useState(null);
  const [correlationMatrix, setCorrelationMatrix] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileUpload = async (file) => {
    setLoading(true);
    setError('');

    try {
      // Parse the file
      const result = await parseFile(file);
      setData(result.data);
      setHeaders(result.headers);

      // Get numeric columns
      const numCols = getNumericColumns(result.data);
      setNumericColumns(numCols);

      // Calculate statistics
      const statistics = calculateAllStats(result.data, numCols);
      setStats(statistics);

      // Calculate correlation matrix
      if (numCols.length > 1) {
        const corrMatrix = calculateCorrelationMatrix(result.data, numCols);
        setCorrelationMatrix(corrMatrix);
      }

      setLoading(false);
    } catch (err) {
      setError('Error processing file: ' + err.message);
      setLoading(false);
    }
  };

  // Prepare data for radar chart (using first 5 rows and numeric columns)
  const prepareRadarData = () => {
    if (!data || numericColumns.length === 0) return [];
    
    return data.slice(0, 5).map((row, index) => {
      const radarRow = { name: `Row ${index + 1}` };
      numericColumns.slice(0, 5).forEach(col => {
        radarRow[col] = row[col];
      });
      return radarRow;
    });
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <h1>Insightify</h1>
          <p>Data Analysis Dashboard - Upload your CSV or Excel file to get started</p>
        </div>
      </header>

      <div className="dashboard-content">
        <FileUpload onFileUpload={handleFileUpload} />

        {loading && <div className="loading">Processing your file...</div>}
        {error && <div className="error">{error}</div>}

        {data && (
          <>
            <div className="data-stats-container">
              <DataPreview data={data} headers={headers} />
              <StatsPanel stats={stats} />
            </div>

            {numericColumns.length > 0 && (
              <div className="charts-section">
                <h2> Data Visualizations</h2>

                <div className="charts-grid">
                  <BarChartComponent
                    data={data.slice(0, 20)}
                    xKey={headers[0]}
                    yKeys={numericColumns.slice(0, 3)}
                    title="Bar Chart"
                  />

                  <LineChartComponent
                    data={data.slice(0, 20)}
                    xKey={headers[0]}
                    yKeys={numericColumns.slice(0, 3)}
                    title="Line Chart"
                  />

                  <AreaChartComponent
                    data={data.slice(0, 20)}
                    xKey={headers[0]}
                    yKeys={numericColumns.slice(0, 3)}
                    title="Area Chart"
                  />

                  <HistogramComponent
                    data={data}
                    columnName={numericColumns[0]}
                    title={`Histogram - ${numericColumns[0]}`}
                    bins={15}
                  />

                  {numericColumns.length > 1 && (
                    <RadarChartComponent
                      data={prepareRadarData()}
                      title="Radar Chart"
                    />
                  )}

                  {correlationMatrix && (
                    <HeatmapComponent
                      correlationMatrix={correlationMatrix}
                      title="Correlation Heatmap"
                    />
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;