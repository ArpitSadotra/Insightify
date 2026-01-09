import { useState } from 'react';

const FileUpload = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    processFile(file);
  };

  const processFile = (file) => {
    if (!file) return;

    const fileExtension = file.name.split('.').pop().toLowerCase();
    
    if (fileExtension !== 'csv' && fileExtension !== 'xlsx' && fileExtension !== 'xls') {
      setError('Please upload a CSV or Excel file');
      setFileName('');
      return;
    }

    setError('');
    setFileName(file.name);
    onFileUpload(file);
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-upload-area ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-input"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        
        <label htmlFor="file-input" className="file-upload-label">
          <div className="upload-icon">📁</div>
          <p className="upload-text">
            {fileName ? fileName : 'Drag and drop your file here or click to browse'}
          </p>
          <p className="upload-subtext">Supported formats: CSV, XLSX, XLS</p>
        </label>
      </div>
      
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default FileUpload;