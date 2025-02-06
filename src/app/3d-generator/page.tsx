"use client";

import { useState } from "react";
import {
  ClearButton,
  Container,
  DividerLine,
  FlexBox,
  PrimaryButton,
  StyledTitle,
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
} from "@/services/model";
import { useMessage } from "@/context/message-context";
import { HrLine } from "@/components/common";
import DragDropUpload from "@/components/drag-drop-upload";
import Edit from "@/icons/edit";
import ModelViewer from "@/components/model-viewer";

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

export default function Community() {
  const { showMessage } = useMessage();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);
  const [texturePrompt, setTexturePrompt] = useState("");
  const [textureImage, setTextureImage] = useState<File | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return showMessage("Please enter a prompt!", "warning");

    setLoading(true);
    try {
      const response = await generateModel(prompt);
      if (response.taskId) {
        setJobId(response.taskId); // Store jobId to show texture form
        showMessage("Model generated successfully!", "success");
      } else {
        showMessage("Failed to generate model!", "error");
      }
      setPrompt("");
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFromImage = async () => {
    if (!image) return showMessage("Please upload an image!", "warning");

    setLoading(true);
    try {
      const response = await generateModelFromImage(image);
      if (response.taskId) {
        setJobId(response.taskId); // Store jobId to show texture form
        showMessage("Image model generated successfully!", "success");
      } else {
        showMessage("Failed to generate model!", "error");
      }
      setImage(null);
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
              <ModelViewer src="https://modelviewer.dev/shared-assets/models/Astronaut.glb" />
              {/* <p>3D Model will appear here</p> */}
            </CenteredData>
          </RelativeContainer>
        </FlexBox>

        <FlexBox $width="50%" $height="300px">
          <FlexBox $width="400" $direction="column">
            {!jobId ? (
              <>
                {/* First Form: Model Generation */}
                <FlexBox className="mb-3" $align="center" $gap="20">
                  <StyledTitle level={5}>
                    <Format />
                    &nbsp; Generate
                  </StyledTitle>
                </FlexBox>

                <DragDropUpload
                  onFileUpload={(uploadedFile) => {
                    setImage(uploadedFile);
                    showMessage(`Selected file: ${uploadedFile.name}`, "info");
                  }}
                />

                <FlexBox>
                  <PrimaryButton
                    className="mt-3"
                    type="primary"
                    icon={<Magic />}
                    onClick={handleGenerateFromImage}
                    disabled={loading || !image}
                  >
                    {loading ? "Uploading..." : "Generate"}
                  </PrimaryButton>
                </FlexBox>

                <div className="mt-1">
                  <DividerLine variant="solid">or</DividerLine>
                </div>

                <FlexBox className="mb-3">
                  <CustomInput
                    placeholder="Prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={loading}
                  />
                </FlexBox>

                <HrLine />

                <FlexBox>
                  <PrimaryButton
                    className="mt-3"
                    iconPosition="start"
                    type="primary"
                    icon={<Magic />}
                    onClick={handleGenerate}
                    disabled={loading || !prompt}
                  >
                    {loading ? "Generating..." : "Generate"}
                  </PrimaryButton>
                </FlexBox>
              </>
            ) : (
              <>
                {/* Second Form: Texture Generation */}
                <FlexBox className="mb-3" $align="center" $gap="20">
                  <StyledTitle level={5}>Edit Texture</StyledTitle>
                  <ClearButton type="text" icon={<Edit />}>
                    Modify Texture
                  </ClearButton>
                </FlexBox>

                <CustomInput
                  placeholder="Texture prompt"
                  value={texturePrompt}
                  onChange={(e) => setTexturePrompt(e.target.value)}
                  disabled={loading}
                />
                <PrimaryButton
                  className="mt-3"
                  icon={<Magic />}
                  type="primary"
                  onClick={handleGenerateTextureFromText}
                  disabled={loading || !texturePrompt}
                >
                  {loading ? "Processing..." : "Generate Texture from Text"}
                </PrimaryButton>

                <div className="mt-1">
                  <DividerLine variant="solid">or</DividerLine>
                </div>

                <DragDropUpload
                  onFileUpload={(uploadedFile) => {
                    setTextureImage(uploadedFile);
                    showMessage(`Selected file: ${uploadedFile.name}`, "info");
                  }}
                />
                <PrimaryButton
                  className="mt-3"
                  icon={<Magic />}
                  type="primary"
                  onClick={handleGenerateTextureFromImage}
                  disabled={loading || !textureImage}
                >
                  {loading ? "Processing..." : "Generate Texture from Image"}
                </PrimaryButton>
              </>
            )}
          </FlexBox>
        </FlexBox>
      </FlexBox>
    </Container>
  );
}
