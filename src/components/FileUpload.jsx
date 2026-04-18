import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

function FileUpload({ onFileUpload }) {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0 && onFileUpload) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive, acceptedFiles } = useDropzone({
    onDrop,
    accept: {
      'text/javascript': ['.js'],
      'text/typescript': ['.ts'],
      'text/x-python': ['.py']
    },
    maxFiles: 1
  });

  const file = acceptedFiles[0];

  return (
    <div 
      {...getRootProps()} 
      className={`p-8 rounded-sm border-2 border-dashed flex flex-col items-center justify-center gap-4 text-center group transition-colors cursor-pointer ${
        isDragActive 
          ? 'border-primary bg-surface/50' 
          : 'border-outline-variant/30 hover:border-primary/50 bg-surface-container-high'
      }`}
    >
      <input {...getInputProps()} />
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-primary text-3xl" data-icon="cloud_upload">cloud_upload</span>
      </div>
      <div>
        <h3 className="font-headline font-bold text-on-surface tracking-wide">UPLOAD MANIFEST</h3>
        {file ? (
          <p className="text-sm font-bold text-primary font-mono mt-2">
            {file.name} <span className="text-xs font-normal text-on-surface-variant">({(file.size / 1024).toFixed(1)} KB)</span>
          </p>
        ) : (
          <p className="text-xs text-on-surface-variant font-body mt-1">
            {isDragActive ? "Drop the file to upload..." : "Drag and drop .js, .py, or .ts files"}
          </p>
        )}
      </div>
      {!file && <div className="text-[10px] text-outline tracking-widest uppercase font-headline">MAX FILE SIZE: 25MB</div>}
    </div>
  );
}

export default FileUpload;
