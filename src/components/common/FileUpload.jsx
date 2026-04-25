import React, { useState } from 'react'

const FileUpload = ({ label, onFileSelect }) => {
  const [fileName, setFileName] = useState("")

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFileName(file.name)
      onFileSelect(file)
    }
  }

  return (
    <div className="p-4 border-2 border-dashed rounded-lg text-center">
      <label className="cursor-pointer">
        <p className="font-medium">{label}</p>
        <input type="file" className="hidden" onChange={handleFile} />
      </label>

      {fileName && (
        <p className="text-green-600 mt-2">✓ {fileName}</p>
      )}
    </div>
  )
}

export default FileUpload