import { forwardRef, useCallback, useImperativeHandle } from "react";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";
import AddPhoto from "@/icons/add_photo";
import { ObjFileUploader } from "./obj-file-upload";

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

const ImagePreview = styled.img`
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: 10px;
`;

const Instructions = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-top: 6px;
`;

interface TextureDragDropProps {
  onFileUpload: (file: File) => void;
  preview: string | null;
  onObjUploadStart: () => void;
  onObjUploadComplete: (success: boolean) => void;
  showModelViewer?: boolean;
}

export interface TextureDragDropRef {
  reset: () => void;
}

const TextureDragDrop = forwardRef<TextureDragDropRef, TextureDragDropProps>(
  ({ onFileUpload, preview, onObjUploadStart, onObjUploadComplete, showModelViewer }, ref) => {
    const onDrop = useCallback(
      (acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
          const file = acceptedFiles[0];
          
          // If it's an OBJ file, use ObjFileUploader
          if (file.name.toLowerCase().endsWith('.obj')) {
            ObjFileUploader.uploadFile(file, {
              onUploadComplete: onObjUploadComplete,
              onUploadStart: onObjUploadStart,
            });
            return;
          }

          // Handle regular texture image uploads
          onFileUpload(file);
        }
      },
      [onFileUpload, onObjUploadStart, onObjUploadComplete]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      accept: showModelViewer ? {
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
        "image/webp": [".webp"]
      } : {
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
        "image/webp": [".webp"],
        "application/object": [".obj"]
      },
      maxSize: 100 * 1024 * 1024,
    });

    useImperativeHandle(ref, () => ({
      reset: () => {
        onFileUpload(null as unknown as File);
      },
    }));

    // Update the instructions text based on showModelViewer
    const supportedFormats = showModelViewer 
      ? "Supported Formats: .png, .jpg, .jpeg, .webp"
      : "Supported Formats: .png, .jpg, .jpeg, .webp, .obj";

    return (
      <StyledDropzone {...getRootProps()} style={{ borderColor: isDragActive ? "#6b7280" : "#d1d5db" }}>
        <input {...getInputProps()} />
        {preview ? (
          <ImagePreview src={preview} alt="Preview" />
        ) : (
          <div>
            <AddPhoto width={40} height={40} />
            <Instructions>
              <strong>Click to upload or Drag & Drop</strong>
            </Instructions>
            <Instructions>{supportedFormats}</Instructions>
            <Instructions>
              Max Size: {showModelViewer ? "30MB for images" : "100MB for OBJ, 30MB for images"}
            </Instructions>
          </div>
        )}
      </StyledDropzone>
    );
  }
);

TextureDragDrop.displayName = "TextureDragDrop";

export default TextureDragDrop;