const DataPreview = ({ data, headers }) => {
  if (!data || data.length === 0) {
    return <div className="data-preview">No data to display</div>;
  }

  // Show first 10 rows
  const previewData = data.slice(0, 10);

  return (
    <div className="data-preview">
      <h2>Data Preview (First 10 rows)</h2>
      <p className="data-info">Total rows: {data.length}</p>
      
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              {headers.map((header, index) => (
                <th key={index}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {previewData.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {headers.map((header, colIndex) => (
                  <td key={colIndex}>
                    {row[header] !== null && row[header] !== undefined 
                      ? String(row[header]) 
                      : '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataPreview;