import { useEffect, useRef } from 'react';
import Plotly from 'plotly.js-dist';

const HeatmapComponent = ({ correlationMatrix, title }) => {
  const plotRef = useRef(null);

  useEffect(() => {
    if (!correlationMatrix || Object.keys(correlationMatrix).length === 0) {
      return;
    }

    const columns = Object.keys(correlationMatrix);
    
    // Create z-values (2D array) for heatmap
    const z = columns.map(col1 => 
      columns.map(col2 => correlationMatrix[col1][col2])
    );

    const data = [{
      type: 'heatmap',
      x: columns,
      y: columns,
      z: z,
      colorscale: [
        [0, '#3D9970'],
        [0.5, '#FFFFFF'],
        [1, '#FF4136']
      ],
      zmid: 0,
      zmin: -1,
      zmax: 1,
      text: z.map(row => row.map(val => val.toFixed(2))),
      hovertemplate: 'X: %{x}<br>Y: %{y}<br>Correlation: %{z:.2f}<extra></extra>',
      showscale: true,
      colorbar: {
        title: 'Correlation',
        titleside: 'right'
      }
    }];

    const layout = {
      title: title || 'Correlation Heatmap',
      xaxis: {
        title: '',
        side: 'bottom'
      },
      yaxis: {
        title: '',
        autorange: 'reversed'
      },
      width: 600,
      height: 600,
      margin: {
        l: 100,
        r: 50,
        t: 100,
        b: 100
      }
    };

    const config = {
      responsive: true,
      displayModeBar: true,
      displaylogo: false
    };

    Plotly.newPlot(plotRef.current, data, layout, config);

    return () => {
      if (plotRef.current) {
        Plotly.purge(plotRef.current);
      }
    };
  }, [correlationMatrix, title]);

  if (!correlationMatrix || Object.keys(correlationMatrix).length === 0) {
    return <div className="chart-container">No correlation data available for heatmap</div>;
  }

  return (
    <div className="chart-container">
      <div ref={plotRef} style={{ width: '100%', height: '600px' }} />
    </div>
  );
};

export default HeatmapComponent;