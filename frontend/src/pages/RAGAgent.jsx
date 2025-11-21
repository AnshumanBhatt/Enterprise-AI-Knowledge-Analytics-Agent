/**
 * RAG Agent Page
 *
 * Chat interface for querying documents and databases using RAG (Retrieval-Augmented Generation)
 * Features:
 * - ChatGPT-like conversational interface
 * - Complete responses from unified agent (handles both documents and SQL databases)
 * - Auto-scrolling to latest message
 * - Loading states and error handling
 */

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateRAGResponse } from '../lib/api';

export default function RAGAgent() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  /**
   * Auto-scroll to bottom when new messages arrive
   */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Handle sending a query
   */
  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    // Add user message to chat
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setError('');
    setLoading(true);

    try {
      // Call the generate endpoint (non-streaming)
      const response = await generateRAGResponse(userMessage.content);

      // Add assistant response to chat
      const assistantMessage = {
        role: 'assistant',
        content: response.answer || response.response || 'No response generated',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle Enter key to send message
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-800">RAG Agent</h1>
        <p className="text-sm text-gray-600 mt-1">
          Ask questions about your documents
        </p>
      </header>

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <p className="text-lg font-medium">Start a conversation</p>
              <p className="text-sm mt-2">Ask questions about your uploaded documents</p>
            </div>
          )}

          {messages.map((message, index) => (
            <div key={index}>
              {message.role === 'user' ? (
                <UserMessage content={message.content} />
              ) : (
                <AssistantMessage content={message.content} />
              )}
            </div>
          ))}

          {/* Error display */}
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md">
              <strong>Error:</strong> {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-gray-200 bg-white px-4 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a question about your documents..."
              disabled={loading}
              rows={1}
              className="flex-1 resize-none rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * User message component
 */
function UserMessage({ content }) {
  return (
    <div className="flex justify-end">
      <div className="bg-blue-600 text-white rounded-lg px-4 py-3 max-w-2xl">
        <p className="whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  );
}

/**
 * Assistant message component with markdown rendering
 */
function AssistantMessage({ content }) {
  return (
    <div className="flex justify-start">
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-4 py-3 max-w-2xl prose prose-sm prose-gray">
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  );
}
