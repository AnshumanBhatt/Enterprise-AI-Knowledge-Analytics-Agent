/**
 * FileUpload Component
 *
 * Provides file upload functionality for ingesting documents into the RAG pipeline
 * Features:
 * - File selection input
 * - Upload to backend /api/ingest endpoint
 * - Loading state during upload
 * - Success/error message display
 * - Form reset after successful upload
 */

import { useState } from 'react';
import { uploadFile } from '../lib/api';

export default function FileUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  /**
   * Handle file selection
   * Updates state when user selects a file
   */
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    // Clear any previous messages when new file is selected
    setMessage('');
  };

  /**
   * Handle file upload
   * Sends the file to the backend ingest endpoint using API helper
   */
  const handleUpload = async () => {
    // Validation: check if file is selected
    if (!file) {
      setMessage('Please select a file');
      setMessageType('error');
      return;
    }

    // Start upload
    setUploading(true);
    setMessage('');

    try {
      const data = await uploadFile(file);

      // Success
      setMessage(`Success: ${data.status || 'File uploaded successfully'}`);
      setMessageType('success');
      // Reset file input
      setFile(null);
      // Clear the file input element
      document.getElementById('fileInput').value = '';
    } catch (error) {
      // Error from backend or network
      setMessage(`Error: ${error.message}`);
      setMessageType('error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      {/* Card container */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Upload Document</h2>

        {/* File input section */}
        <div className="space-y-4">
          <div>
            <label htmlFor="fileInput" className="block text-sm font-medium text-gray-700 mb-2">
              Select a file to ingest
            </label>
            <input
              id="fileInput"
              type="file"
              onChange={handleFileChange}
              disabled={uploading}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border-0
                file:text-sm file:font-semibold
                file:bg-blue-50 file:text-blue-700
                hover:file:bg-blue-100
                disabled:opacity-50 disabled:cursor-not-allowed"
            />
            {file && (
              <p className="mt-2 text-sm text-gray-600">
                Selected: <span className="font-medium">{file.name}</span>
              </p>
            )}
          </div>

          {/* Upload button */}
          <button
            onClick={handleUpload}
            disabled={uploading || !file}
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {uploading ? 'Uploading...' : 'Upload File'}
          </button>

          {/* Message display */}
          {message && (
            <div
              className={`p-3 rounded-md ${
                messageType === 'success'
                  ? 'bg-green-100 border border-green-400 text-green-700'
                  : 'bg-red-100 border border-red-400 text-red-700'
              }`}
            >
              {message}
            </div>
          )}
        </div>

        {/* Info section */}
        <div className="mt-6 p-4 bg-gray-50 rounded-md">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Note:</span> Supported file types include PDF, TXT, DOCX, and more.
            The file will be processed and ingested into the RAG pipeline's vector database.
          </p>
        </div>
      </div>
    </div>
  );
}
