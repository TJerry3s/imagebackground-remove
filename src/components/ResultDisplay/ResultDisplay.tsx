'use client';

import { useState } from 'react';

interface ResultDisplayProps {
  originalFile: File;
  processedImage: {
    url: string;
    blob: Blob;
  };
  onReset: () => void;
}

export default function ResultDisplay({
  originalFile,
  processedImage,
  onReset,
}: ResultDisplayProps) {
  const [showComparison, setShowComparison] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = processedImage.url;
    link.download = `removed-bg-${originalFile.name}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <svg
            className="w-8 h-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Background Removed Successfully!
        </h2>
        <p className="text-gray-600">
          Your image is ready to download
        </p>
      </div>

      <div className="mb-6">
        <img
          src={processedImage.url}
          alt="Processed image"
          className="w-full h-auto rounded-lg shadow-md bg-gray-100"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download Image
        </button>

        <button
          onClick={() => setShowComparison(!showComparison)}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          {showComparison ? 'Hide Comparison' : 'Show Comparison'}
        </button>

        <button
          onClick={onReset}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Process Another
        </button>
      </div>

      {showComparison && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Original</h3>
            <img
              src={URL.createObjectURL(originalFile)}
              alt="Original image"
              className="w-full h-auto rounded-lg shadow-md bg-gray-100"
            />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Background Removed</h3>
            <img
              src={processedImage.url}
              alt="Processed image"
              className="w-full h-auto rounded-lg shadow-md bg-gray-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
