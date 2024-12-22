"use client";

import { StyledParagraph, PrimaryButton, StyledTitle } from "@/components";
import { MdArrowForward } from 'react-icons/md';

export default function Home() {
  return (
    <>
      <StyledTitle>
        Dimensify <br />
        Hub for 3D creators
      </StyledTitle>
      <StyledParagraph>
        Dimensify is a platform for 3D creators to sell, share, and collaborate on 3D assets across industries. From gaming to architecture and virtual reality, our marketplace helps artists monetize their work.
      </StyledParagraph>
      <br />
      <PrimaryButton icon={<MdArrowForward />} iconPosition="end">
        Generate Now
      </PrimaryButton>
      &nbsp;
      <PrimaryButton icon={<MdArrowForward />} iconPosition="end">
        Login
      </PrimaryButton>
      &nbsp;
      <PrimaryButton icon={<MdArrowForward />} iconPosition="end" type="primary">Explore 3D Library</PrimaryButton>
    </>
  );
}
