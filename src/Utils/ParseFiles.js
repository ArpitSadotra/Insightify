import Papa from 'papaparse';
import * as XLSX from 'xlsx';

/**
 * Parse CSV or Excel files and return data as array of objects
 * @param {File} file - The uploaded file
 * @returns {Promise} - Resolves with parsed data
 */
export const parseFile = (file) => {
  return new Promise((resolve, reject) => {
    const fileExtension = file.name.split('.').pop().toLowerCase();

    if (fileExtension === 'csv') {
      // Parse CSV
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.errors.length > 0) {
            reject(results.errors);
          } else {
            resolve({
              data: results.data,
              headers: results.meta.fields
            });
          }
        },
        error: (error) => {
          reject(error);
        }
      });
    } else if (fileExtension === 'xlsx' || fileExtension === 'xls') {
      // Parse Excel
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          
          // Get first sheet
          const firstSheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[firstSheetName];
          
          // Convert to JSON
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
            header: 1,
            defval: null 
          });
          
          if (jsonData.length === 0) {
            reject(new Error('Empty file'));
            return;
          }
          
          // First row as headers
          const headers = jsonData[0];
          const rows = jsonData.slice(1);
          
          // Convert to array of objects
          const dataObjects = rows.map(row => {
            const obj = {};
            headers.forEach((header, index) => {
              obj[header] = row[index];
            });
            return obj;
          });
          
          resolve({
            data: dataObjects,
            headers: headers
          });
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = (error) => {
        reject(error);
      };
      
      reader.readAsArrayBuffer(file);
    } else {
      reject(new Error('Unsupported file format. Please upload CSV or Excel file.'));
    }
  });
};

/**
 * Get numeric columns from data
 * @param {Array} data - Array of objects
 * @returns {Array} - Array of column names that contain numeric data
 */
export const getNumericColumns = (data) => {
  if (!data || data.length === 0) return [];
  
  const firstRow = data[0];
  const numericColumns = [];
  
  Object.keys(firstRow).forEach(key => {
    const values = data.map(row => row[key]).filter(val => val !== null && val !== undefined);
    const numericValues = values.filter(val => typeof val === 'number' || !isNaN(Number(val)));
    
    // If more than 80% of values are numeric, consider it a numeric column
    if (numericValues.length / values.length > 0.8) {
      numericColumns.push(key);
    }
  });
  
  return numericColumns;
};

/**
 * Get categorical columns from data
 * @param {Array} data - Array of objects
 * @returns {Array} - Array of column names that contain categorical data
 */
export const getCategoricalColumns = (data) => {
  if (!data || data.length === 0) return [];
  
  const firstRow = data[0];
  const categoricalColumns = [];
  
  Object.keys(firstRow).forEach(key => {
    const values = data.map(row => row[key]).filter(val => val !== null && val !== undefined);
    const numericValues = values.filter(val => typeof val === 'number' || !isNaN(Number(val)));
    
    // If less than 80% of values are numeric, consider it categorical
    if (numericValues.length / values.length <= 0.8) {
      categoricalColumns.push(key);
    }
  });
  
  return categoricalColumns;
};