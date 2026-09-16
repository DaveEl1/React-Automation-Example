import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { ElementBlock } from './ElementBlock';

export function FileUploadElement() {
  const [fileName, setFileName] = useState('');

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    setFileName(file ? file.name : '');
  };

  return (
    <ElementBlock name="file-upload" title="File Upload" output={fileName || 'No file selected'}>
      <input
        id="ui-file-upload"
        data-testid="ui-file-upload"
        type="file"
        onChange={handleChange}
      />
    </ElementBlock>
  );
}
