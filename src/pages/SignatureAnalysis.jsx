import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ImageUploader from '../components/ImageUploader';
import { extractTextFromImage, downloadText } from '../services/ocrService';

/**
 * Signature Analysis Page Component
 * Handles prescription/signature OCR and text extraction
 */
const SignatureAnalysis = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [extractedText, setExtractedText] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    /**
     * Handle image selection
     * @param {File} file - Selected image file
     */
    const handleImageSelect = (file) => {
        setSelectedImage(file);
        setExtractedText('');
        setError('');
        setSuccess('');
    };

    /**
     * Process the image and extract text
     */
    const handleConvertToText = async () => {
        if (!selectedImage) {
            setError('Please select an image first');
            return;
        }

        setIsProcessing(true);
        setProgress(0);
        setError('');
        setSuccess('');

        try {
            const result = await extractTextFromImage(selectedImage, (p) => {
                setProgress(p);
            });

            if (result.success) {
                setExtractedText(result.text);
                setSuccess('Text extracted successfully!');
            }
        } catch (err) {
            setError(err.message || 'Failed to extract text from image');
        } finally {
            setIsProcessing(false);
            setProgress(0);
        }
    };

    /**
     * Handle download of extracted text
     */
    const handleDownload = () => {
        if (extractedText) {
            downloadText(extractedText, 'prescription.txt');
        }
    };

    /**
     * Handle reset/clear
     */
    const handleReset = () => {
        setSelectedImage(null);
        setExtractedText('');
        setError('');
        setSuccess('');
        setProgress(0);
    };

    return (
        <div className="min-h-screen bg-gradient-pink flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-6 max-w-4xl">
                {/* Page Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Doctor Signature Analysis</h1>
                    <p className="text-gray-500 mt-2">
                        Upload a prescription or doctor's signature to extract text
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Left Column - Upload */}
                    <div className="card-soft p-6 animate-slide-in">
                        <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Upload Image
                        </h2>

                        <ImageUploader onImageSelect={handleImageSelect} disabled={isProcessing} />

                        {/* Convert Button */}
                        <div className="mt-6">
                            <button
                                onClick={handleConvertToText}
                                disabled={!selectedImage || isProcessing}
                                className={`btn-primary w-full flex items-center justify-center ${!selectedImage || isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                                    }`}
                            >
                                {isProcessing ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Processing... {progress}%
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        Convert to Text
                                    </>
                                )}
                            </button>

                            {/* Progress Bar */}
                            {isProcessing && (
                                <div className="mt-4">
                                    <div className="w-full bg-pink-100 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-pink-500 to-pink-600 h-2 rounded-full transition-all duration-300"
                                            style={{ width: `${progress}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-center text-sm text-gray-500 mt-2">
                                        Analyzing image... {progress}%
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column - Result */}
                    <div className="card-soft p-6 animate-slide-in delay-200">
                        <h2 className="text-xl font-semibold text-gray-700 mb-4 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Extracted Text
                        </h2>

                        {/* Error/Success Messages */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center">
                                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-600 text-sm flex items-center">
                                <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                {success}
                            </div>
                        )}

                        {/* Text Output */}
                        <div className="relative">
                            <textarea
                                value={extractedText}
                                onChange={(e) => setExtractedText(e.target.value)}
                                placeholder="Extracted text will appear here..."
                                className="w-full h-64 sm:h-80 px-4 py-3 rounded-xl border-2 border-pink-200 bg-white/50 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 focus:outline-none transition-all duration-300 resize-none text-gray-700 placeholder-pink-300"
                                disabled={isProcessing}
                            />

                            {extractedText && (
                                <div className="absolute bottom-3 right-3 flex space-x-2">
                                    <button
                                        onClick={handleDownload}
                                        className="p-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors"
                                        title="Download text"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Action Buttons */}
                        {extractedText && (
                            <div className="mt-4 flex space-x-3">
                                <button
                                    onClick={handleReset}
                                    className="btn-secondary flex-1"
                                >
                                    Start Over
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Info Section */}
                <div className="mt-8 card-glass p-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">How to Use</h3>
                    <ol className="list-decimal list-inside space-y-2 text-gray-600">
                        <li>Upload a prescription image (JPG, PNG, or GIF)</li>
                        <li>Click "Convert to Text" to extract the content</li>
                        <li>Review and edit the extracted text if needed</li>
                        <li>Download the text for your records</li>
                    </ol>
                    <div className="mt-4 p-3 bg-pink-50 rounded-xl">
                        <p className="text-sm text-pink-600">
                            <strong>Note:</strong> This tool uses OCR technology to extract text from images.
                            For best results, use clear, high-resolution images with good contrast.
                        </p>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-4 text-center text-gray-400 text-sm">
                <p>© 2026 Medi AI - Your Health Assistant</p>
            </footer>
        </div>
    );
};

export default SignatureAnalysis;
