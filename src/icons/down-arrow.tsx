const DownArrowSvg = ({ height = 18, width = 18 }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 3.75L9 14.25"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M14.25 9L9 14.25L3.75 9"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const DownArrow = ({ height = 18, width = 18 }) => (
  <DownArrowSvg height={height || 18} width={width || 18} />
);

export default DownArrow;
