"use client";

import { Container, FlexBox, StyledTitle, PrimaryButton } from "@/components";
import CardComponent from "@/components/Card";
import { HrLine } from "@/components/common";
import BannerComponent from "@/components/Banner";
import { CustomInput } from "@/components/form-elements";
import Vector from "@/icons/vector";
import Trending from "@/icons/trending";
import Person from "@/icons/person";
import Mood from "@/icons/mood";
import Shopping from "@/icons/shopping";
import Download from "@/icons/download";
import Bolt from "@/icons/bolt";
import DownArrow from "@/icons/down-arrow";

export default function Community() {
  const items = Array.from({ length: 20 }, (_, index) => (
    <CardComponent 
      key={index}
      imageSrc={`https://source.unsplash.com/random/200x200?sig=${index}`} 
      altText={`Image ${index}`} 
      // name={`User ${index}`} 
    />
  ));

  const firstTwoCards = items.slice(0, 2);
  const remainingCards = items.slice(2);

  return (
    <>
      <Container className="mt-5">
        <FlexBox $wrap="wrap" $direction="column" $gap={20} $width="100%">
          <StyledTitle level={3} margin="0" fontWeight={700}>
            Artist Community
          </StyledTitle>

          <StyledTitle level={1} margin="0" fontWeight={700}>
            A Community of 3D Assets by <br /> Artists for Artists!
          </StyledTitle>

          <FlexBox $width={648}>
            <CustomInput
              $height={61}
              $width={648}
              $fontWeight={500}
              $borderRadius={20}
              placeholder="Search by Model or Artist name"
              prefix={<Vector height={24} width={24} />}
            />
          </FlexBox>

          <FlexBox $direction="row" $gap={20}>
            <PrimaryButton
              iconPosition="start"
              type="primary"
              icon={<Trending width={19} height={11} />}
            >
              Trending
            </PrimaryButton>

            <PrimaryButton
              iconPosition="start"
              $borderColor="grey"
              icon={<Person width={15} height={16} />}
            >
              Following
            </PrimaryButton>

            <PrimaryButton
              iconPosition="start"
              $borderColor="grey"
              icon={<Bolt width={13} height={18} />}
            >
              New
            </PrimaryButton>

            <PrimaryButton
              iconPosition="start"
              $borderColor="grey"
              icon={<Download width={15} height={15} />}
            >
              Most Downloaded
            </PrimaryButton>

            <PrimaryButton
              iconPosition="start"
              $borderColor="grey"
              icon={<Shopping width={19} height={19} />}
            >
              On Sale
            </PrimaryButton>

            <PrimaryButton
              iconPosition="start"
              $borderColor="grey"
              icon={<Mood width={19} height={19} />}
            >
              Free
            </PrimaryButton>
          </FlexBox>
        </FlexBox>
      </Container>

      <HrLine />

      <Container className="mt-5">
        <FlexBox $wrap="wrap" $gap={20} $width="100%">
          {firstTwoCards.map((card) => card)}
          <BannerComponent />
          {remainingCards.map((card) => card)}
        </FlexBox>

        <FlexBox $justify="center" $gap={20} $width="100%" className="mb-5">
          <PrimaryButton
            iconPosition="end"
            className="mt-5"
            icon={<DownArrow width={18} height={18} />}
          >
            Load More
          </PrimaryButton>
        </FlexBox>
      </Container>
    </>
  );
}
