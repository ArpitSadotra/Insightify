/**
 * Calculate mean (average) of an array
 */
export const calculateMean = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  const sum = numericValues.reduce((acc, val) => acc + val, 0);
  return sum / numericValues.length;
};

/**
 * Calculate median of an array
 */
export const calculateMedian = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  const sorted = [...numericValues].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  
  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2;
  }
  return sorted[middle];
};

/**
 * Calculate mode of an array
 */
export const calculateMode = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  const frequency = {};
  let maxFreq = 0;
  let modes = [];
  
  numericValues.forEach(value => {
    frequency[value] = (frequency[value] || 0) + 1;
    if (frequency[value] > maxFreq) {
      maxFreq = frequency[value];
      modes = [value];
    } else if (frequency[value] === maxFreq && !modes.includes(value)) {
      modes.push(value);
    }
  });
  
  // If all values appear only once, there's no mode
  if (maxFreq === 1) return null;
  
  return modes.length === 1 ? modes[0] : modes;
};

/**
 * Calculate standard deviation
 */
export const calculateStdDev = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  const mean = calculateMean(numericValues);
  const squaredDiffs = numericValues.map(value => Math.pow(value - mean, 2));
  const variance = squaredDiffs.reduce((acc, val) => acc + val, 0) / numericValues.length;
  
  return Math.sqrt(variance);
};

/**
 * Calculate variance
 */
export const calculateVariance = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  const mean = calculateMean(numericValues);
  const squaredDiffs = numericValues.map(value => Math.pow(value - mean, 2));
  
  return squaredDiffs.reduce((acc, val) => acc + val, 0) / numericValues.length;
};

/**
 * Calculate min value
 */
export const calculateMin = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  return Math.min(...numericValues);
};

/**
 * Calculate max value
 */
export const calculateMax = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  return Math.max(...numericValues);
};

/**
 * Calculate range
 */
export const calculateRange = (values) => {
  const min = calculateMin(values);
  const max = calculateMax(values);
  
  if (min === null || max === null) return null;
  
  return max - min;
};

/**
 * Calculate quartiles
 */
export const calculateQuartiles = (values) => {
  const numericValues = values.filter(v => typeof v === 'number' && !isNaN(v));
  if (numericValues.length === 0) return null;
  
  const sorted = [...numericValues].sort((a, b) => a - b);
  const n = sorted.length;
  
  const q1Index = Math.floor(n * 0.25);
  const q2Index = Math.floor(n * 0.5);
  const q3Index = Math.floor(n * 0.75);
  
  return {
    q1: sorted[q1Index],
    q2: sorted[q2Index],
    q3: sorted[q3Index]
  };
};

/**
 * Calculate all statistics for a column
 */
export const calculateColumnStats = (data, columnName) => {
  const values = data.map(row => row[columnName]);
  
  return {
    column: columnName,
    mean: calculateMean(values),
    median: calculateMedian(values),
    mode: calculateMode(values),
    stdDev: calculateStdDev(values),
    variance: calculateVariance(values),
    min: calculateMin(values),
    max: calculateMax(values),
    range: calculateRange(values),
    quartiles: calculateQuartiles(values),
    count: values.filter(v => v !== null && v !== undefined).length
  };
};

/**
 * Calculate statistics for all numeric columns
 */
export const calculateAllStats = (data, numericColumns) => {
  const stats = {};
  
  numericColumns.forEach(column => {
    stats[column] = calculateColumnStats(data, column);
  });
  
  return stats;
};