import { forwardRef, useCallback, useImperativeHandle, useState, useEffect } from "react";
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
  padding: 16px;

  @media (max-width: 768px) {
    height: 180px;
  }

  @media (max-width: 480px) {
    height: 150px;
    padding: 8px;
  }

  &:hover {
    border-color: #6b7280;
  }
`;

const ImagePreview = styled.img`
  width: 200px;
  height: 200px;
  object-fit: cover;
  border-radius: 10px;

  @media (max-width: 768px) {
    width: 180px;
    height: 180px;
  }

  @media (max-width: 480px) {
    width: 140px;
    height: 140px;
  }
`;

const Instructions = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-top: 6px;

  @media (max-width: 480px) {
    font-size: 12px;
    margin-top: 4px;
  }
`;

const CameraButton = styled.button`
  background: ${props => props.theme.token.colorPrimary};
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 12px;
  margin: 8px auto;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  gap: 8px;
  position: relative;

  &:hover::after {
    content: ${props => props.disabled ? '"Access Dimensify on Phone"' : 'none'};
    position: absolute;
    bottom: 120%;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
  }

  @media (max-width: 1024px) {
    /* Enable for iPad and smaller */
    opacity: 1;
    cursor: pointer;
    &:hover::after {
      content: none;
    }
  }

  @media (min-width: 1025px) {
    /* Disable for desktop */
    opacity: 0.7;
  }
`;

const HiddenInput = styled.input`
  display: none;
`;

const UploadContainer = styled.div`
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;

  @media (max-width: 480px) {
    max-width: 100%;
    padding: 0 8px;
  }
`;

const IconWrapper = styled.div`
  @media (max-width: 480px) {
    svg {
      width: 32px;
      height: 32px;
    }
  }
`;

interface DragDropUploadProps {
  onFileUpload: (file: File) => void;
  image: string | null;
}

export interface DragDropUploadRef {
  reset: () => void;
}

const useDeviceType = () => {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const checkDevice = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    
    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return isDesktop;
};

const DragDropUpload = forwardRef<DragDropUploadRef, DragDropUploadProps>(
  ({ onFileUpload, image }, ref) => {
    const isDesktop = useDeviceType();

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
      <UploadContainer>
        <StyledDropzone
          {...getRootProps()}
          style={{ borderColor: isDragActive ? "#6b7280" : "#d1d5db" }}
        >
          <input {...getInputProps()} />
          {image ? (
            <ImagePreview src={image} alt="Uploaded Image" />
          ) : (
            <div>
            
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
          disabled={isDesktop}
        />
        <CameraButton 
          onClick={() => !isDesktop && document.getElementById('camera-input')?.click()}
          type="button"
          disabled={isDesktop}
        >
          📸 Take Photo
        </CameraButton>
      </UploadContainer>
    );
  }
);

DragDropUpload.displayName = "DragDropUpload";

export default DragDropUpload;