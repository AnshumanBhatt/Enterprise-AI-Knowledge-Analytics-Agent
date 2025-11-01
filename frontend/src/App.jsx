/**
 * Main App Component
 *
 * Root component of the application
 * Handles:
 * - Authentication context provider
 * - Conditional rendering based on auth state (Landing vs Dashboard)
 * - Loading state while checking authentication
 *
 * Flow:
 * 1. App loads → AuthProvider checks for existing session
 * 2. If loading → show loading spinner
 * 3. If authenticated → show Dashboard
 * 4. If not authenticated → show Landing page (login/signup)
 */

import { AuthProvider, useAuth } from './contexts/AuthContext';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';

/**
 * AppContent Component
 * Must be inside AuthProvider to access auth context
 */
function AppContent() {
  const { user, loading } = useAuth();

  // Show loading spinner while checking authentication state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Render Dashboard if user is authenticated, otherwise show Landing page
  return user ? <Dashboard /> : <Landing />;
}

/**
 * Main App Component
 * Wraps the app with AuthProvider
 */
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
