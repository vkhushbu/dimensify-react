import AddPhoto from "@/icons/add_photo";
import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";

const StyledDropzone = styled.div`
  width: 100%;
  height: 200px;
  border: 2px dashed #d1d5db;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  cursor: pointer;
  background: #fafafa;
  transition: border 0.3s ease-in-out;

  &:hover {
    border-color: #6b7280;
  }
`;

const Instructions = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-top: 6px;
`;

interface DragDropUploadProps {
  onFileUpload: (file: File) => void;
}

export default function DragDropUpload({ onFileUpload }: DragDropUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFileUpload(acceptedFiles[0]); // Send file to parent component
      }
    },
    [onFileUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/webp": [".webp"],
    },
    maxSize: 30 * 1024 * 1024, // 30MB max file size
  });

  return (
    <StyledDropzone {...getRootProps()} style={{ borderColor: isDragActive ? "#6b7280" : "#d1d5db" }}>
      <input {...getInputProps()} />
      <div>
        <AddPhoto width={40} height={40} />
        <Instructions>
          <strong>Click to upload or Drag & Drop</strong>
        </Instructions>
        <Instructions>Supported Formats: .png, .jpg, .jpeg, .webp</Instructions>
        <Instructions>Max Size: 30MB</Instructions>
      </div>
    </StyledDropzone>
  );
}
