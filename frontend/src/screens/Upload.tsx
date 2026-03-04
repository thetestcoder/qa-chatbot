import React, { useState } from 'react';


function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<Map<string, string> | null>(null);

  const handleForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target as HTMLFormElement);
    const file = formData.get('file') as File;
    console.log(file);
    if (file.name == '' && file.size == 0) {
      setIsLoading(false);
      setError('No file selected');
      return;
    };
    setFile(file);
    setIsLoading(true);
    // api call to backend /upload
    const url = 'http://localhost:8000/upload';
    fetch(url, {
      method: 'POST',
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        setApiResponse(new Map(Object.entries(data)));
        setIsLoading(false);
        setFile(null);
      })
      .catch((error) => {
        console.error(error);
        setIsLoading(false);
        setError('Upload failed');
      });
  };

  return (
    <>
      <div className="container mb-4">Upload Screen
        <form className="mt-4" name="upload-form" method="post" onSubmit={handleForm}>
          <input type="file" name="file" className='form-control' accept='.pdf,.doc,.docx,.txt' />
          {error && <div className="text-danger mt-2">{error}</div>}
          <button type="submit" className="btn btn-primary mt-2" disabled={isLoading}>
            {isLoading ? 'Uploading...' : 'Upload'}
          </button>
        </form>
        {apiResponse && (
          <div>
            {Array.from(apiResponse.entries()).map(([key, value]) => (
              <div key={key}>
                <strong>{key}:</strong> {value}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Upload;
