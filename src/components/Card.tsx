import React from "react";
import styled from "styled-components";
// import BookMark from "@/icons/book-mark";
// import Paid from "@/icons/paid";
// import Favorite from "@/icons/favorite";
import Image from "next/image";
import Link from "next/link";

const Card = styled.div`
  width: 285px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  position: relative;
  cursor: pointer;
`;

// const PriceTag = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 4px;
//   font-size: 14px;
//   font-weight: 600;
//   color: #000000;
//   position: absolute;
//   top: 10px;
//   left: 10px;
//   background-color: #f0f0f0;
//   padding: 4px 8px;
//   border-radius: 10px;
//   border: 1px solid #dedede;
// `;

// const SaveIcon = styled.div`
//   cursor: pointer;
//   font-size: 16px;
//   color: #9ca3af;
//   position: absolute;
//   top: 10px;
//   right: 10px;
// `;

const CardImage = styled.div`
  margin: 24px 0px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  img {
    max-width: 80%;
    max-height: 100%;
    border-radius: 8px;
  }
`;

// const CardFooter = styled.div`
//   padding: 12px 16px;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   border-top: 1px solid #e5e7eb;
//   font-family: "Inter", sans-serif;
//   font-size: 14px;
//   color: #181818;
// `;

// const ProfileSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

// const Avatar = styled.div`
//   width: 32px;
//   height: 32px;
//   border-radius: 50%;
//   background-color: #e5e7eb;
// `;

// const Name = styled.span`
//   font-weight: 500;
//   color: #111827;
// `;

// const Likes = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 4px;
//   font-size: 14px;
//   color: #6b7280;
// `;

interface CardProps {
  imageSrc: string;
  altText: string;
  // name: string;
}

const CardComponent: React.FC<CardProps> = ({ imageSrc, altText }) => {
  return (
    <Link href={`/3d-generator?imageSrc=${encodeURIComponent(imageSrc)}`} passHref>
    <Card>
      {/* <PriceTag>
        <Paid />
        10
      </PriceTag> */}

      {/* <SaveIcon>
        <BookMark />
      </SaveIcon> */}

      <CardImage>
        <Image
          width={184}
          height={200}
          src={imageSrc}
          alt={altText}
        />
      </CardImage>

      {/* <CardFooter>
        <ProfileSection>
          <Avatar />
          <Name>John Doe</Name>
        </ProfileSection> */}
        {/* <Likes>
          <Favorite height={17} width={20} />
          243
        </Likes> */}
      {/* </CardFooter> */}
    </Card>
    </Link>
  );
};

export default CardComponent;
