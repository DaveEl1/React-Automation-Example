import { useState } from 'react';

export function FileUploadElement() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <section className="ui-element-block">
      <h3>File upload</h3>
      <div className="ui-element-controls">
        <input data-testid="ui-file-upload" type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} />
      </div>
      {files.length > 0 && (
        <>
          <ul data-testid="ui-file-upload-list" className="upload-list">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`} data-testid={`ui-file-upload-item-${index}`}>
                {file.name} ({(file.size / 1024).toFixed(1)} KB)
              </li>
            ))}
          </ul>
          <button data-testid="ui-file-upload-clear-button" type="button" className="btn btn-secondary" onClick={() => setFiles([])}>
            Clear files
          </button>
        </>
      )}
    </section>
  );
}
