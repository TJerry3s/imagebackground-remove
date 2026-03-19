'use client';

import { useState } from 'react';
import FileUploader from '@/components/FileUploader/FileUploader';
import ProcessingStatus from '@/components/ProcessingStatus/ProcessingStatus';
import ResultDisplay from '@/components/ResultDisplay/ResultDisplay';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import type { ProcessedImage } from '@/types';

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [processedImage, setProcessedImage] = useState<ProcessedImage | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setProcessedImage(null);
    setError(null);
  };

  const handleProcessingComplete = (result: ProcessedImage) => {
    setProcessedImage(result);
    setIsProcessing(false);
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setProcessedImage(null);
    setError(null);
  };

  const handleProcessStart = async () => {
    if (!selectedFile) return;

    setIsProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('provider', 'removebg');

      const response = await fetch('/api/remove-background', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to process image');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      handleProcessingComplete({ url, blob });
    } catch (err) {
      handleError(err instanceof Error ? err.message : 'Processing failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Remove Image Backgrounds
        </h1>
        <p className="text-xl text-gray-600">
          Upload an image and remove its background instantly with AI
        </p>
      </div>

      {error && (
        <ErrorMessage
          message={error}
          onDismiss={() => setError(null)}
        />
      )}

      {!processedImage && !isProcessing && (
        <FileUploader
          onFileSelect={handleFileSelect}
          onProcessStart={handleProcessStart}
          onError={handleError}
          selectedFile={selectedFile}
        />
      )}

      {isProcessing && (
        <ProcessingStatus
          fileName={selectedFile?.name || 'image'}
          onComplete={handleProcessingComplete}
          onError={handleError}
        />
      )}

      {processedImage && !isProcessing && (
        <ResultDisplay
          originalFile={selectedFile!}
          processedImage={processedImage}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
