import { useState } from "react";
import styled from "styled-components";
import Download from "@/icons/download";
import { createPortal } from "react-dom";

const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Card = styled.div`
  position: relative;
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  width: 400px;
  z-index: 1001;
  margin-bottom: 200px;
`;

const Title = styled.h2`
  font-size: 16px;
  color: #1f2937;
  margin: 0 0 16px 0;
  font-weight: normal;

  span {
    color: #1f2937;
  }
`;

const FormatContainer = styled.div`
  background: #f3f4f6;
  border-radius: 12px;
  padding: 8px;
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  width: 100%;
`;

const FormatOption = styled.button<{ $active?: boolean }>`
  flex: 1;
  padding: 8px 24px;
  border-radius: 8px;
  border: none;
  background: ${props => props.$active ? '#ffffff' : 'transparent'};
  cursor: pointer;
  font-size: 16px;
  color: #1f2937;
  box-shadow: ${props => props.$active ? '0 2px 4px rgba(0, 0, 0, 0.1)' : 'none'};
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.$active ? '#ffffff' : '#e5e7eb'};
  }
`;

const DownloadButton = styled.button`
  width: 100%;
  padding: 12px;
  background: #1f2937;
  color: white;
  border: none;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s ease;

  &:hover {
    background: #374151;
  }

  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
`;

interface DownloadCardProps {
  onDownload: (format: string) => void;
  disabled?: boolean;
  isOpen: boolean;
  onClose: () => void;
}

const DownloadCard = ({ onDownload, disabled, isOpen, onClose }: DownloadCardProps) => {
  const formats = ['obj', 'glb'];
  const [selectedFormat, setSelectedFormat] = useState('obj');

  if (!isOpen) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <PopupOverlay onClick={onClose}>
      <Card onClick={e => e.stopPropagation()}>
        <Title>Choose <span>Format</span></Title>
        <FormatContainer>
          {formats.map((format) => (
            <FormatOption
              key={format}
              $active={selectedFormat === format}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFormat(format);
              }}
            >
              {format}
            </FormatOption>
          ))}
        </FormatContainer>
        <DownloadButton
          onClick={() => {
            onDownload(selectedFormat);
            onClose();
          }}
          disabled={disabled}
        >
          <Download />
          Downloaded
        </DownloadButton>
      </Card>
    </PopupOverlay>,
    document.body
  );
};

export default DownloadCard; 