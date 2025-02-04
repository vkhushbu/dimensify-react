"use client";

import { useState } from "react";
import { Container, FlexBox, PrimaryButton, StyledTitle } from "@/components";
import { CustomInput } from "@/components/form-elements";
import Format from "@/icons/format";
import Magic from "@/icons/magic";
import Image from "next/image";
import styled from "styled-components";
import { generateModel } from "@/services/model";
import { useMessage } from "@/context/message-context";
import { HrLine } from "@/components/common";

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

  const handleGenerate = async () => {
    if (!prompt) return alert("Please enter a prompt!");

    try {
      const response = await generateModel(prompt);
      showMessage(response.message || "Job is added to the queue");
    } catch {
      showMessage("Something went wrong.!", "error");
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

              <FlexBox className="mb-3">
                <CustomInput
                  placeholder="Enter a prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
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
                >
                  Generate
                </PrimaryButton>
              </FlexBox>
            </FlexBox>
          </FlexBox>
        </FlexBox>
      </Container>
    </>
  );
}
