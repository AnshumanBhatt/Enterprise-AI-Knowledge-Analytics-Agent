/**
 * Vault Page
 *
 * Data ingestion page for uploading and processing files
 * Features:
 * - Two sections: Documents and SQLite Files
 * - Document upload with mode selection
 * - SQLite file upload with optional description
 * - Document Library and SQLite Files Library buttons
 */

import FileUpload from '../components/FileUpload';
import SQLiteFileUpload from '../components/SQLiteFileUpload';

export default function Vault() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-800">Vault</h1>
        <p className="text-sm text-gray-600 mt-1">
          Upload and manage your documents and databases
        </p>
      </header>

      {/* Main content */}
      <main className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Documents Section */}
            <div>
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Documents
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Upload PDFs, DOCX, TXT and other document formats for RAG processing
                </p>
              </div>
              <FileUpload />
            </div>

            {/* SQLite Files Section */}
            <div>
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
                    />
                  </svg>
                  SQLite Databases
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Upload SQLite databases for natural language querying
                </p>
              </div>
              <SQLiteFileUpload />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
