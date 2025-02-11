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

interface DragDropUploadProps {
  onFileUpload: (file: File) => void;
  image: string | null; // Add image prop
}

// Define the type for the ref
export interface DragDropUploadRef {
  reset: () => void;
}

const DragDropUpload = forwardRef<DragDropUploadRef, DragDropUploadProps>(
  ({ onFileUpload, image }, ref) => {
    const onDrop = useCallback(
      (acceptedFiles: File[]) => {
        if (acceptedFiles.length > 0) {
          const file = acceptedFiles[0];
        //   resizeImage(file, 200, 200, (resizedImage) => {
            onFileUpload(file); // Send the original file to the parent component
        //   });
        }
      },
      [onFileUpload]
    );

    // const resizeImage = (
    //   file: File,
    //   width: number,
    //   height: number,
    //   callback: (resizedImage: string) => void
    // ) => {
    //   const reader = new FileReader();
    //   reader.onload = (event) => {
    //     const img = new Image();
    //     img.src = event.target?.result as string;
    //     img.onload = () => {
    //       const canvas = document.createElement("canvas");
    //       const ctx = canvas.getContext("2d");
    //       canvas.width = width;
    //       canvas.height = height;
    //       ctx?.drawImage(img, 0, 0, width, height);
    //       const resizedImage = canvas.toDataURL("image/jpeg");
    //       callback(resizedImage);
    //     };
    //   };
    //   reader.readAsDataURL(file);
    // };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
      onDrop,
      accept: {
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
        "image/webp": [".webp"],
      },
      maxSize: 30 * 1024 * 1024, // 30MB max file size
    });

    // Expose the reset method via ref
    useImperativeHandle(ref, () => ({
      reset: () => {
        // No need to reset internal state since it's controlled by the parent
        onFileUpload(null as unknown as File); // Pass a dummy file to trigger reset
      },
    }));

    return (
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
    );
  }
);
DragDropUpload.displayName = "DragDropUpload";

export default DragDropUpload;