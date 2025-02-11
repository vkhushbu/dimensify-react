import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styled from "styled-components";

const images = [
  "/images/home/fairy_tale_2_f.png",
  "/images/home/chest.png",
  "/images/home/robot_1.png",
  "/images/home/phone.png",
  "/images/home/robot.png",
  "/images/home/train.png",
  "/images/home/weatherworn.png",
];

// Styled component for the slider container
const SliderContainer = styled.div`
  position: relative;
  width: 500px;
  height: 500px;
  overflow: hidden;
`;

// Styled component for the image
const StyledImage = styled(motion.img)`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
`;

const ImageSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // Change image every 3 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <SliderContainer>
      <AnimatePresence mode="wait">
        <StyledImage
          key={images[index]}
          src={images[index]}
          alt="Dimensify"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>
    </SliderContainer>
  );
};

export default ImageSlider;
