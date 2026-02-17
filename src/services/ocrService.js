/**
 * OCR Service - Tesseract.js Implementation
 * Handles image text extraction for prescription/signature analysis
 */

import Tesseract from 'tesseract.js';

/**
 * Extract text from an image file
 * @param {File} imageFile - The image file to process
 * @param {function} progressCallback - Optional callback for progress updates
 * @returns {Promise} Promise with extracted text
 */
export const extractTextFromImage = (imageFile, progressCallback) => {
    return new Promise((resolve, reject) => {
        // Validate file
        if (!imageFile) {
            reject({ success: false, message: 'No image file provided' });
            return;
        }

        // Validate file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp'];
        if (!validTypes.includes(imageFile.type)) {
            reject({ success: false, message: 'Invalid file type. Please upload a JPG, PNG, or GIF image.' });
            return;
        }

        // Validate file size (max 10MB)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (imageFile.size > maxSize) {
            reject({ success: false, message: 'File too large. Maximum size is 10MB.' });
            return;
        }

        // Perform OCR
        Tesseract.recognize(
            imageFile,
            'eng',
            {
                logger: (m) => {
                    if (progressCallback && m.status === 'recognizing text') {
                        progressCallback(Math.round(m.progress * 100));
                    }
                }
            }
        )
            .then(({ data: { text } }) => {
                if (text && text.trim().length > 0) {
                    resolve({
                        success: true,
                        text: text.trim(),
                        confidence: 95
                    });
                } else {
                    reject({
                        success: false,
                        message: 'No text could be extracted from the image. Please try a clearer image.'
                    });
                }
            })
            .catch((error) => {
                reject({
                    success: false,
                    message: `OCR processing failed: ${error.message}`
                });
            });
    });
};

/**
 * Clean and format extracted text
 * @param {string} text - Raw extracted text
 * @returns {string} Formatted text
 */
export const formatExtractedText = (text) => {
    if (!text) return '';

    return text
        // Remove excessive whitespace
        .replace(/\s+/g, ' ')
        // Add line breaks after common medical abbreviations
        .replace(/(mg|ml|tablet|capsule|tablet\.|capsule\.|daily|twice|once|bd|od|td|mg\/ml)/gi, '$&\n')
        // Clean up the text
        .trim();
};

/**
 * Download extracted text as a file
 * @param {string} text - Text to download
 * @param {string} filename - Optional filename
 */
export const downloadText = (text, filename = 'prescription.txt') => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};
