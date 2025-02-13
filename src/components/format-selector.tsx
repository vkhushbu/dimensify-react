import styled from "styled-components";

const FormatContainer = styled.div`
  background: #f3f4f6;
  border-radius: 12px;
  padding: 8px;
  display: flex;
  gap: 12px;
`;

const FormatOption = styled.button<{ $active?: boolean }>`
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

const Title = styled.h2`
  font-size: 24px;
  color: #111827;
  margin-bottom: 16px;
`;

interface FormatSelectorProps {
  selectedFormat: string;
  onFormatChange: (format: string) => void;
}

const FormatSelector = ({ selectedFormat, onFormatChange }: FormatSelectorProps) => {
  const formats = ['fbx', 'obj', 'glb', 'stl', 'blend'];

  return (
    <div>
      <Title>Choose Format</Title>
      <FormatContainer>
        {formats.map((format) => (
          <FormatOption
            key={format}
            $active={selectedFormat === format}
            onClick={() => onFormatChange(format)}
          >
            {format}
          </FormatOption>
        ))}
      </FormatContainer>
    </div>
  );
};

export default FormatSelector; 