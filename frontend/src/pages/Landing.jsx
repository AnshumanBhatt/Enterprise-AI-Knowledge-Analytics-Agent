/**
 * Landing Page
 *
 * Public landing page displayed to unauthenticated users
 * Features:
 * - Welcome message and app description
 * - Toggle between Login and Signup forms
 * - Responsive design
 *
 * Note: Users must authenticate to access the main application (Dashboard)
 */

import { useState } from 'react';
import Login from '../components/Login';
import Signup from '../components/Signup';

export default function Landing() {
  // State to toggle between login and signup forms
  const [showLogin, setShowLogin] = useState(true);

  /**
   * Toggle between login and signup forms
   */
  const toggleForm = () => {
    setShowLogin(!showLogin);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            RAG Pipeline
          </h1>
          <p className="text-gray-600">
            Retrieval-Augmented Generation Document Processing System
          </p>
        </div>

        {/* Main content - Auth forms */}
        <div className="flex justify-center">
          {showLogin ? (
            <Login onToggleForm={toggleForm} />
          ) : (
            <Signup onToggleForm={toggleForm} />
          )}
        </div>

        {/* Footer info */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            Upload and process documents using AI-powered retrieval
          </p>
        </div>
      </div>
    </div>
  );
}
