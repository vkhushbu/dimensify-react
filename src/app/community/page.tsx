"use client";

import { Container, FlexBox, StyledTitle, PrimaryButton } from "@/components";
import {
  MdOutlineAddShoppingCart,
  MdOutlineBolt,
  MdOutlineFileDownload,
  MdPersonOutline,
  MdTrendingUp,
  MdMood,
} from "react-icons/md";
import styled from "styled-components";
import PrimaryInput from "@/components/Input";

const ContentContainer = styled(Container)`
  min-height: 900px;
`;

export default function Community() {
  return (
    <>
      <ContentContainer>
        <StyledTitle level={3} margin="0" fontWeight={700}>
          Artist Community
        </StyledTitle>

        <StyledTitle level={1} margin="0" fontWeight={700}>
          A Community of 3D Assets by <br /> Artists for Artists!
        </StyledTitle>

        <FlexBox $direction="row" $gap={20}>
          <PrimaryButton
            icon={<MdTrendingUp size={18} />}
            iconPosition="start"
            type="primary"
          >
            Trending
          </PrimaryButton>
          <PrimaryButton
            icon={<MdPersonOutline size={18} />}
            iconPosition="start"
          >
            Following
          </PrimaryButton>
          <PrimaryButton
            icon={<MdOutlineBolt size={18} />}
            iconPosition="start"
          >
            New
          </PrimaryButton>

          <PrimaryButton
            icon={<MdOutlineFileDownload size={18} />}
            iconPosition="start"
          >
            Most Downloaded
          </PrimaryButton>

          <PrimaryButton
            icon={<MdOutlineAddShoppingCart size={18} />}
            iconPosition="start"
          >
            On Sale
          </PrimaryButton>

          <PrimaryButton icon={<MdMood size={18} />} iconPosition="start">
            Free
          </PrimaryButton>
        </FlexBox>
        <PrimaryInput placeholder="Search by Model or Artist name" />
      </ContentContainer>
    </>
  );
}
