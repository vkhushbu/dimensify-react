"use client";

import { useCallback, useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Container,
  DividerLine,
  FlexBox,
  PrimaryButton,
} from "@/components";
import { CustomInput } from "@/components/form-elements";
import Format from "@/icons/format";
import Magic from "@/icons/magic";
import Image from "next/image";
import styled from "styled-components";
import {
  generateModel,
  generateModelFromImage,
  generateTextureFromText,
  generateTextureFromImage,
  generatedModel,
} from "@/services/model";
import { useMessage } from "@/context/message-context";
import { HrLine } from "@/components/common";
import DragDropUpload, { DragDropUploadRef } from "@/components/drag-drop-upload";
import Edit from "@/icons/edit";
import ModelViewer from "@/components/model-viewer";
import { getGlbUrl } from "@/utils/helper";

const RelativeContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`;

const CenteredData = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  transform: translate(-50%, -50%);
`;

const resizeImage = (
  file: File,
  width: number,
  height: number,
  callback: (resizedImage: string) => void
) => {
  if (!file || !(file instanceof Blob)) {
    console.error("Invalid file provided to resizeImage:", file);
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new window.Image();
    img.src = event.target?.result as string;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = width;
      canvas.height = height;
      ctx?.drawImage(img, 0, 0, width, height);
      const resizedImage = canvas.toDataURL("image/jpeg");
      callback(resizedImage);
    };
  };
  reader.readAsDataURL(file);
};

function ImageLoader({ onFileUpload }: { onFileUpload: (file: File) => void }) {
  const searchParams = useSearchParams();
  const imageSrc = searchParams.get("imageSrc");
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleFileUpload = useCallback((uploadedFile: File) => {
    if (!uploadedFile || !(uploadedFile instanceof Blob)) {
      console.error("Invalid file uploaded:", uploadedFile);
      return;
    }

    resizeImage(uploadedFile, 200, 200, (resizedImage) => {
      setImagePreview(resizedImage);
      onFileUpload(uploadedFile); // Notify parent component about the file upload
    });
  }, [onFileUpload]);

  useEffect(() => {
    if (typeof imageSrc === "string") {
      fetch(imageSrc)
        .then((response) => response.blob())
        .then((blob) => {
          const file = new File([blob], "uploaded-image", { type: blob.type });
          handleFileUpload(file);
        })
        .catch((error) => {
          console.error("Error fetching the image:", error);
        });
    }
  }, [imageSrc, handleFileUpload]);

  return (
    <DragDropUpload
      onFileUpload={handleFileUpload}
      image={imagePreview}
    />
  );
}

export default function Community() {
  const { showMessage } = useMessage();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [glbUrl, setGlbUrl] = useState<string | null>(null);
  const [texturePrompt, setTexturePrompt] = useState("");
  const [textureImage, setTextureImage] = useState<File | null>(null);
  const [polling, setPolling] = useState<NodeJS.Timeout | null>(null);
  const [activeSection, setActiveSection] = useState<"generate" | "edit">("generate");
  const [textureImagePreview, setTextureImagePreview] = useState<string | null>(null);

  const jobIdRef = useRef(jobId);
  jobIdRef.current = jobId;

  const dragDropUploadRef = useRef<DragDropUploadRef>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedTaskId = localStorage.getItem("taskId");
      setJobId(storedTaskId ?? null);
    }
  }, []);

  const handleGeneratedModel = useCallback(async () => {
    if (!jobIdRef.current) return;
    try {
      const response = await generatedModel(jobIdRef.current);
      if (response.glb) {
        setGlbUrl(getGlbUrl(response.glb));
        showMessage("Model generated successfully!", "success");
        if (polling) {
          clearInterval(polling);
          setPolling(null);
        }
      } else {
        showMessage("Model generation in progress...", "info");
      }
    } catch {
      showMessage("Something went wrong!", "error");
    }
  }, [polling, showMessage]);

  useEffect(() => {
    if (jobId && !polling) {
      const interval = setInterval(() => {
        handleGeneratedModel();
      }, 15000);
      setPolling(interval);
    }

    return () => {
      if (polling) {
        clearInterval(polling);
      }
    };
  }, [handleGeneratedModel, jobId, polling]);

  const handleGenerate = async () => {
    if (!prompt) return showMessage("Please enter a prompt!", "warning");
    setLoading(true);
    try {
      const response = await generateModel(prompt);
      if (response.taskId) {
        setJobId(response.taskId);
        if (typeof window !== "undefined") {
          localStorage.setItem("taskId", response.taskId);
        }
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModel();
        }, 15000);
        setPolling(interval);
        showMessage("Model request sent. Generating...", "info");
      } else {
        showMessage("Failed to generate model!", "error");
      }
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFromImage = async () => {
    if (!image) return showMessage("Please upload an image!", "warning");

    setLoading(true);
    setPrompt("");
    try {
      const response = await generateModelFromImage(image);
      if (response.taskId) {
        setJobId(response.taskId);
        if (typeof window !== "undefined") {
          localStorage.setItem("taskId", response.taskId);
        }
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModel();
        }, 15000);
        setPolling(interval);
        showMessage("Image model generated successfully!", "success");
      } else {
        showMessage("Failed to generate model!", "error");
      }
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTextureFromText = async () => {
    if (!texturePrompt || !jobId)
      return showMessage("Enter text and generate a model first!", "warning");

    setLoading(true);
    try {
      const response = await generateTextureFromText(texturePrompt, jobId);
      if (response.taskId) {
        setJobId(response.taskId);
        if (typeof window !== "undefined") {
          localStorage.setItem("taskId", response.taskId);
        }
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModel();
        }, 15000);
        setPolling(interval);
      }
      showMessage(
        response.message || "Texture applied successfully!",
        "success"
      );
      setTexturePrompt("");
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateTextureFromImage = async () => {
    if (!textureImage || !jobId)
      return showMessage(
        "Upload an image and generate a model first!",
        "warning"
      );

    setLoading(true);
    try {
      const response = await generateTextureFromImage(textureImage, jobId);
      if (response.taskId) {
        setJobId(response.taskId);
        if (typeof window !== "undefined") {
          localStorage.setItem("taskId", response.taskId);
        }
        if (polling) clearInterval(polling);
        const interval = setInterval(() => {
          handleGeneratedModel();
        }, 15000);
        setPolling(interval);
      }
      showMessage(
        response.message || "Texture applied successfully!",
        "success"
      );
      setTextureImage(null);
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDownGenerate = () => {
    setImage(null);
    if (dragDropUploadRef.current) {
      dragDropUploadRef.current.reset();
    }
  };

  const handleKeyDownTextureGenerate = () => {
    setTextureImage(null);
    if (dragDropUploadRef.current) {
      dragDropUploadRef.current.reset();
    }
  };

  const handleGenerateModel = () => {
    if (image) {
      handleGenerateFromImage();
    } else if (prompt) {
      handleGenerate();
    } else {
      showMessage("Please upload an image or enter a prompt!", "warning");
    }
  };

  const handleTextureGenerateModel = () => {
    if (textureImage) {
      handleGenerateTextureFromImage();
    } else if (texturePrompt) {
      handleGenerateTextureFromText();
    } else {
      showMessage("Please upload an image or enter a prompt!", "warning");
    }
  };

  const handleTextureFileUpload = (uploadedFile: File) => {
    if (!uploadedFile || !(uploadedFile instanceof Blob)) {
      console.error("Invalid file uploaded:", uploadedFile);
      return;
    }

    setTexturePrompt("");
    resizeImage(uploadedFile, 200, 200, (resizedImage) => {
      setTextureImage(uploadedFile);
      setTextureImagePreview(resizedImage);
      showMessage(`Selected file: ${uploadedFile.name}`, "info");
    });
  };

  const handleImageUpload = (uploadedFile: File) => {
    if (!uploadedFile || !(uploadedFile instanceof Blob)) {
      console.error("Invalid file uploaded:", uploadedFile);
      return;
    }

    setImage(uploadedFile);
    setPrompt(""); // Clear the prompt when an image is uploaded
  };

  // Synchronize prompt and image states
  useEffect(() => {
    if (prompt && image) {
      setImage(null); // Clear the image when a prompt is entered
      if (dragDropUploadRef.current) {
        dragDropUploadRef.current.reset(); // Reset the drag and drop upload component
      }
    }
  }, [prompt]);

  useEffect(() => {
    if (image && prompt) {
      setPrompt(""); // Clear the prompt when an image is uploaded
    }
  }, [image]);

  return (
    <Container className="mt-5 mb-5">
      <FlexBox $width="100%" $gap="50">
        <FlexBox $width="50%" $height="300px">
          <RelativeContainer>
            <Image
              src="/images/grid-generator.png"
              height={680}
              width={621}
              alt="3D Model will appear here"
            />
            <CenteredData>
              {glbUrl ? (
                <ModelViewer src={glbUrl} />
              ) : (
                <p className="text-center">3D Model will appear here</p>
              )}
            </CenteredData>
          </RelativeContainer>
        </FlexBox>

        <FlexBox $width="50%" $height="300px">
          <FlexBox $width="400" $direction="column">
            <FlexBox className="mb-3" $align="center" $gap="20">
              <PrimaryButton
                type="primary"
                size="small"
                icon={<Format />}
                onClick={() => setActiveSection("generate")}
                disabled={activeSection === "generate"}
              >
                Generate
              </PrimaryButton>

              <PrimaryButton
                type="primary"
                size="small"
                icon={<Edit />}
                onClick={() => setActiveSection("edit")}
                disabled={activeSection === "edit" || !jobId}
              >
                Edit Texture
              </PrimaryButton>
            </FlexBox>

            {activeSection === "generate" ? (
              <>
                <Suspense fallback={<div>Loading image...</div>}>
                  <ImageLoader onFileUpload={handleImageUpload} />
                </Suspense>

                <div className="mt-1">
                  <DividerLine variant="solid">or</DividerLine>
                </div>

                <FlexBox className="mb-3">
                  <CustomInput
                    placeholder="Prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDownGenerate}
                    disabled={loading}
                  />
                </FlexBox>

                <HrLine />

                <PrimaryButton
                  className="mt-3"
                  type="primary"
                  icon={<Magic />}
                  onClick={handleGenerateModel}
                  disabled={loading || (!image && !prompt)} // Enable if either image or prompt is present
                >
                  {loading
                    ? image
                      ? "Uploading..."
                      : "Generating..."
                    : "Generate"}
                </PrimaryButton>
              </>
            ) : (
              <>
                <DragDropUpload
                  ref={dragDropUploadRef}
                  onFileUpload={handleTextureFileUpload}
                  image={textureImagePreview}
                />

                <div className="mt-1">
                  <DividerLine variant="solid">or</DividerLine>
                </div>

                <CustomInput
                  placeholder="Texture prompt"
                  value={texturePrompt}
                  onChange={(e) => {
                    setTexturePrompt(e.target.value);
                    setTextureImage(null); // Clear the texture image when a prompt is entered
                    if (dragDropUploadRef.current) {
                      dragDropUploadRef.current.reset(); // Reset the drag and drop upload component
                    }
                  }}
                  onKeyDown={handleKeyDownTextureGenerate}
                  disabled={loading}
                />

                <PrimaryButton
                  className="mt-3"
                  icon={<Magic />}
                  type="primary"
                  onClick={handleTextureGenerateModel}
                  disabled={!texturePrompt && !textureImage}
                >
                  {loading ? (textureImage ? "Uploading" : "Generating...") : "Generate"}
                </PrimaryButton>
              </>
            )}
          </FlexBox>
        </FlexBox>
      </FlexBox>
    </Container>
  );
}