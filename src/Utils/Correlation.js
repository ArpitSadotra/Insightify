import { calculateMean } from './Statistics';

/**
 * Calculate Pearson correlation coefficient between two arrays
 */
export const calculateCorrelation = (values1, values2) => {
  // Filter out any null/undefined pairs
  const pairs = values1
    .map((v1, i) => [v1, values2[i]])
    .filter(([v1, v2]) => 
      typeof v1 === 'number' && !isNaN(v1) && 
      typeof v2 === 'number' && !isNaN(v2)
    );
  
  if (pairs.length < 2) return null;
  
  const x = pairs.map(p => p[0]);
  const y = pairs.map(p => p[1]);
  
  const meanX = calculateMean(x);
  const meanY = calculateMean(y);
  
  let numerator = 0;
  let sumSquaredDiffX = 0;
  let sumSquaredDiffY = 0;
  
  for (let i = 0; i < x.length; i++) {
    const diffX = x[i] - meanX;
    const diffY = y[i] - meanY;
    
    numerator += diffX * diffY;
    sumSquaredDiffX += diffX * diffX;
    sumSquaredDiffY += diffY * diffY;
  }
  
  const denominator = Math.sqrt(sumSquaredDiffX * sumSquaredDiffY);
  
  if (denominator === 0) return null;
  
  return numerator / denominator;
};

/**
 * Calculate correlation matrix for all numeric columns
 */
export const calculateCorrelationMatrix = (data, numericColumns) => {
  const matrix = {};
  
  numericColumns.forEach(col1 => {
    matrix[col1] = {};
    
    numericColumns.forEach(col2 => {
      if (col1 === col2) {
        matrix[col1][col2] = 1;
      } else {
        const values1 = data.map(row => row[col1]);
        const values2 = data.map(row => row[col2]);
        const correlation = calculateCorrelation(values1, values2);
        matrix[col1][col2] = correlation !== null ? correlation : 0;
      }
    });
  });
  
  return matrix;
};

/**
 * Format correlation matrix for heatmap visualization
 */
export const formatCorrelationForHeatmap = (correlationMatrix) => {
  const columns = Object.keys(correlationMatrix);
  
  const x = columns;
  const y = columns;
  const z = columns.map(col1 => 
    columns.map(col2 => correlationMatrix[col1][col2])
  );
  
  return { x, y, z };
};