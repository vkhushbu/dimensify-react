import styled from "styled-components";

interface FlexBoxProps {
  $direction?: "row" | "row-reverse" | "column" | "column-reverse";
  $justify?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";
  $align?: "stretch" | "flex-start" | "flex-end" | "center" | "baseline";
  $wrap?: "nowrap" | "wrap" | "wrap-reverse";
  $gap?: string | number;
  $width?: string | number;
  $height?: string | number;
}

export const FlexBox = styled.div<FlexBoxProps>`
  display: flex;
  flex-direction: ${({ $direction }) => $direction || "row"};
  justify-content: ${({ $justify }) => $justify || "flex-start"};
  align-items: ${({ $align }) => $align || "stretch"};
  flex-wrap: ${({ $wrap }) => $wrap || "nowrap"};
  gap: ${({ $gap }) => ($gap ? `${$gap}px` : "0")};
  width: ${({ $width }) => ($width ? `${$width}px` : "auto")};
  height: ${({ $height }) => ($height ? `${$height}px` : "auto")};
`;
