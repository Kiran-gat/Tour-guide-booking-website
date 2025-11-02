import React, { useState } from 'react';

const FileUploader = () => {
    const [blobUrl, setBlobUrl] = useState('');
    const [fileName, setFileName] = useState('');
    const [fileType, setFileType] = useState('');
    const [fileInputKey, setFileInputKey] = useState(Date.now()); // To reset the input field

    const handleFileChange = (event) => {
        const file = event.target.files[0]; // Get the first selected file
        if (file) {
            const url = URL.createObjectURL(file); // Generate Blob URL
            setBlobUrl(url); // Store the URL in state
            setFileName(file.name); // Store the file name
            setFileType(file.type); // Store the file type
            console.log('Blob URL:', url);
        } else {
            console.error('No file selected');
        }
    };

    const clearPreview = () => {
        setBlobUrl('');
        setFileName('');
        setFileType('');
        setFileInputKey(Date.now()); // Reset the input key to reset the file input
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center">File Uploader</h2>
            <div className="mb-3">
                <label htmlFor="fileInput" className="form-label">Upload a File</label>
                <input
                    key={fileInputKey} // Reset file input by changing its key
                    type="file"
                    id="fileInput"
                    className="form-control"
                    onChange={handleFileChange}
                    accept="image/*,.pdf,.doc,.docx,.txt" // You can specify accepted file types here
                />
            </div>
            {blobUrl && (
                <div className="mt-4">
                    <h4>File Details:</h4>
                    <p><strong>Name:</strong> {fileName}</p>
                    <p><strong>Type:</strong> {fileType}</p>
                    <p>
                        <strong>Preview:</strong>{' '}
                        {fileType.startsWith('image/') ? (
                            <img
                                src={blobUrl}
                                alt="Uploaded Preview"
                                className="img-thumbnail"
                                style={{ maxWidth: '300px', maxHeight: '300px' }}
                            />
                        ) : (
                            <a href={blobUrl} target="_blank" rel="noopener noreferrer">
                                Open File
                            </a>
                        )}
                    </p>
                    <button
                        className="btn btn-danger mt-2"
                        onClick={clearPreview}
                    >
                        Clear Preview
                    </button>
                </div>
            )}
        </div>
    );
};

export default FileUploader;
