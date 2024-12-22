"use client";

import styled from "styled-components";

interface TypographyProps {
  $level?: 1 | 2 | 3 | 4 | 5 | 6;
  $align?: "left" | "center" | "right" | "justify";
  $fontWeight?: number | "normal" | "bold";
  $colorVariant?: "grey" | "primary";
}

const Typography = styled.h1<TypographyProps>`
  font-size: ${({ $level = 1 }) => {
    switch ($level) {
      case 1:
        return "2.5rem"; // h1
      case 2:
        return "2rem"; // h2
      case 3:
        return "1.75rem"; // h3
      case 4:
        return "1.5rem"; // h4
      case 5:
        return "1.25rem"; // h5
      case 6:
        return "1rem"; // h6
      default:
        return "1rem";
    }
  }};
  font-weight: ${({ $fontWeight, $level = 1 }) =>
    $fontWeight !== undefined ? $fontWeight : $level <= 2 ? "bold" : "normal"};
  margin: 0.5rem 0;
  text-align: ${({ $align = "left" }) => $align};
`;

const CustomTypography = styled(Typography)``;

interface TitleProps extends Partial<TypographyProps> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
}

export const Title: React.FC<TitleProps> = ({
  level = 1,
  children,
  $align,
  $fontWeight,
  ...props
}) => {
  return (
    <CustomTypography
      $level={level}
      $align={$align}
      $fontWeight={$fontWeight}
      {...props}
    >
      {children}
    </CustomTypography>
  );
};

interface AppPProps {
  $fontSize?: string;
  $lineHeight?: string;
  $colorVariant?: "grey" | "primary";
  $margin?: string;
  $padding?: string;
  $align?: "left" | "center" | "right" | "justify";
}

export const AppP = styled.p<AppPProps>`
  font-size: ${({ $fontSize = "1rem" }) => $fontSize};
  line-height: ${({ $lineHeight = "1.5" }) => $lineHeight};
  margin: ${({ $margin = "0" }) => $margin};
  padding: ${({ $padding = "0" }) => $padding};
  text-align: ${({ $align = "left" }) => $align};
`;
