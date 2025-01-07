"use client";

import React from "react";
import styled from "styled-components";
import { PrimaryButton } from "./button";
import { MdArrowForward } from "react-icons/md";
import { FlexBox } from "./flexbox";
import { StyledParagraph, StyledTitle } from "./typography";

const Card = styled.div`
  width: 590px;
  padding: 39px 48px;
  gap: 0px;
  background-color: #848484;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  position: relative;
  cursor: pointer;
`;

const BannerComponent = () => {
  return (
    <Card>
      <>
        <FlexBox $width={590} $direction="column" $gap={16}>
          <StyledTitle level={4} margin="0" fontWeight={700} color="white">
            Generate & Publish your artwork <br />
            and earn money while relaxing on <br />
            your couch!
          </StyledTitle>

          <StyledParagraph color="white" className="p-0 m-1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent{" "}
            <br />
            ex neque, consequat vel tortor vel, vestibulum interdum est
          </StyledParagraph>

          <FlexBox $direction="row">
            <PrimaryButton
              icon={<MdArrowForward size={18} />}
              iconPosition="end"
              $borderColor="white"
            >
              Generate Now
            </PrimaryButton>
          </FlexBox>
        </FlexBox>
      </>
    </Card>
  );
};

export default BannerComponent;
