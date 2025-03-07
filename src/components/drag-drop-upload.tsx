import { forwardRef, useCallback, useImperativeHandle } from "react";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";
import AddPhoto from "@/icons/add_photo";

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

const CameraButton = styled.button`
  background: ${props => props.theme.token.colorPrimary};
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  margin-top: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    opacity: 0.9;
  }
`;

const HiddenInput = styled.input`
  display: none;
`;

interface DragDropUploadProps {
  onFileUpload: (file: File) => void;
  image: string | null;
}

export interface DragDropUploadRef {
  reset: () => void;
}

const DragDropUpload = forwardRef<DragDropUploadRef, DragDropUploadProps>(
  ({ onFileUpload, image }, ref) => {
    const onDrop = useCallback(
      (acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
          onFileUpload(acceptedFiles[0]);
        }
      },
      [onFileUpload]
    );

    const handleCameraCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files[0]) {
        onFileUpload(event.target.files[0]);
      }
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      accept: {
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
        "image/webp": [".webp"],
      },
      maxSize: 30 * 1024 * 1024,
    });

    useImperativeHandle(ref, () => ({
      reset: () => {
        onFileUpload(null as unknown as File);
      },
    }));

    return (
      <div>
        <StyledDropzone
          {...getRootProps()}
          style={{ borderColor: isDragActive ? "#6b7280" : "#d1d5db" }}
        >
          <input {...getInputProps()} />
          {image ? (
            <ImagePreview src={image} alt="Uploaded Image" />
          ) : (
            <div>
              <AddPhoto width={40} height={40} />
              <Instructions>
                <strong>Click to upload or Drag & Drop</strong>
              </Instructions>
              <Instructions>Supported Formats: .png, .jpg, .jpeg, .webp</Instructions>
              <Instructions>Max Size: 30MB</Instructions>
            </div>
          )}
        </StyledDropzone>
        
        <HiddenInput
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleCameraCapture}
          id="camera-input"
        />
        <CameraButton 
          onClick={() => document.getElementById('camera-input')?.click()}
          type="button"
        >
          📸 Take Photo
        </CameraButton>
      </div>
    );
  }
);

DragDropUpload.displayName = "DragDropUpload";

export default DragDropUpload;