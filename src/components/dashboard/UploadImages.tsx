'use client';
import { useState } from 'react';
import { Button, FileTrigger } from 'react-aria-components';

import { uploadFiles, deleteFiles } from '@/actions/upload';

import ImageGrid from './ImageGrid';
import ProgressBar from './ProgressBar';

type UploadImagesProps = {
  disabled?: boolean;
  existedImages?: string[];
};

const UploadImages: React.FC<UploadImagesProps> = ({
  disabled = false,
  existedImages = []
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>(existedImages);

  const clearUploadedFiles = async () => {
    if (uploadedFiles.length === 0) return;

    try {
      const result = await deleteFiles(uploadedFiles);

      if (result.error) {
        setError(result.error);
      } else {
        setUploadedFiles([]);
        setUploadProgress(0);
        // Optionally show success message
        console.log(result.message);
      }
    } catch {
      setError('Failed to delete files');
    }
  };

  const handleFileSelect = (e: FileList | null) => {
    const files = e ? Array.from(e) : [];
    const maxAllowedFiles = 5 - existedImages.length;

    if (files.length > maxAllowedFiles) {
      setError(
        `You can only select ${maxAllowedFiles} more image${maxAllowedFiles === 1 ? '' : 's'} (${existedImages.length} already uploaded)`
      );
      return;
    }

    setError(null);
    setSelectedFiles(files as File[]);
    setUploadProgress(0);
  };

  const handleUpload = async () => {
    if (!selectedFiles || selectedFiles.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);
    setError(null);

    try {
      // Simulate progress for better UX
      setUploadProgress(10);

      const formData = new FormData();
      selectedFiles.forEach((file) => {
        formData.append('files', file);
      });

      setUploadProgress(30);
      const result = await uploadFiles(formData);
      setUploadProgress(80);

      if (result.error) {
        setError(result.error);
        setUploadProgress(0);
      } else if (result.filenames) {
        // Merge new uploads with existing images
        setUploadedFiles([...existedImages, ...result.filenames]);
        setUploadProgress(100);
        // Clear selected files after successful upload
        setSelectedFiles(null);
      }
    } catch {
      setError('Upload failed. Please try again.');
      setUploadProgress(0);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="flow">
      {/* Hidden inputs to pass uploaded filenames to form data */}
      {uploadedFiles.map((filename, index) => (
        <input key={index} type="hidden" name="pictures" value={filename} />
      ))}

      <div className="cluster">
        <FileTrigger
          allowsMultiple={true}
          acceptedFileTypes={['image/*']}
          onSelect={handleFileSelect}
        >
          <Button
            className="button"
            isDisabled={isUploading || disabled || existedImages.length >= 5}
          >
            {isUploading
              ? 'Uploading...'
              : existedImages.length >= 5
                ? 'Max images reached'
                : 'Select a file'}
          </Button>
        </FileTrigger>
        {selectedFiles && !isUploading && (
          <button
            type="button"
            className="button"
            data-variant="primary"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleUpload();
            }}
          >
            Upload
          </button>
        )}
      </div>

      {error && <p className="text-danger">{error}</p>}

      {existedImages.length >= 5 && (
        <p className="text-info">
          Maximum of 5 images reached. Remove some images to upload more.
        </p>
      )}

      {selectedFiles && (
        <div>
          <h4>
            Selected Files ({selectedFiles.length}/{5 - existedImages.length}):
          </h4>
          <ul>
            {selectedFiles.map((file, index) => (
              <li key={index}>
                {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
              </li>
            ))}
          </ul>
        </div>
      )}

      {(isUploading || uploadProgress > 0) && (
        <ProgressBar value={uploadProgress} />
      )}

      {uploadedFiles.length > 0 && (
        <div className="flow">
          <div className="cluster">
            <h4>Uploaded Files ({uploadedFiles.length}/5):</h4>
            <button
              type="button"
              className="button"
              data-variant="secondary"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                clearUploadedFiles();
              }}
            >
              Clear
            </button>
          </div>
          <ImageGrid fileNames={uploadedFiles} />
        </div>
      )}
    </div>
  );
};

export default UploadImages;
