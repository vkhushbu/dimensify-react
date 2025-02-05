"use client";

import { useState } from "react";
import {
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
import { generateModel, generateModelFromImage } from "@/services/model";
import { useMessage } from "@/context/message-context";
import { HrLine } from "@/components/common";
import DragDropUpload from "@/components/drag-drop-upload";

const RelativeContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
`;

const CenteredText = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
`;

export default function Community() {
  const { showMessage } = useMessage();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return showMessage("Please enter a prompt!", "warning");

    setLoading(true);
    try {
      const response = await generateModel(prompt);
      showMessage(response.message || "Job is added to the queue", "success");
      setPrompt("");
    } catch {
      showMessage("Something went wrong.!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFromImage = async () => {
    if (!image) return showMessage("Please upload an image!", "warning");

    setLoading(true);
    try {
      const response = await generateModelFromImage(image);
      showMessage(
        response.message || "Image job is added to the queue",
        "success"
      );
      setImage(null);
    } catch {
      showMessage("Something went wrong!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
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
              <CenteredText>3D Model will appear here</CenteredText>
            </RelativeContainer>
          </FlexBox>
          <FlexBox $width="50%" $height="300px">
            <FlexBox $width="400" $direction="column">
              <div className="mb-3">
                <StyledTitle level={5}>
                  <Format />
                  &nbsp; Generate
                </StyledTitle>
              </div>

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
                  disabled={loading}
                >
                  {loading ? "Generating..." : "Generate"}
                </PrimaryButton>
              </FlexBox>
            </FlexBox>
          </FlexBox>
        </FlexBox>
      </Container>
    </>
  );
}
