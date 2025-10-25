import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ message = 'Something went wrong', onRetry, fullScreen = false }) => {
  const errorContent = (
    <div className="flex flex-col items-center justify-center gap-4 text-center p-8">
      <div className="bg-red-100 p-4 rounded-full">
        <AlertCircle className="w-12 h-12 text-red-600" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Error</h3>
        <p className="text-gray-600 max-w-md">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="btn-primary flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Try Again
        </button>
      )}
    </div>
  );

  if (fullScreen) {
    return <div className="fixed inset-0 bg-white flex items-center justify-center z-50">{errorContent}</div>;
  }

  return errorContent;
};

export default ErrorMessage;