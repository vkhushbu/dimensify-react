const TwitterSvg = ({ height = 18, width = 18 }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 19 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.2144 8.23301L17.4158 1.58301H15.8325L10.5019 7.28301L6.33247 1.58301H1.05469L7.54635 10.4497L1.05469 17.4163H2.63802L8.25885 11.3997L12.6658 17.4163H17.9436L11.2144 8.23301ZM3.4033 2.63856H5.51441L15.5686 16.3608H13.4575L3.4033 2.63856Z"
      fill="currentColor"
    />
  </svg>
);

const Twitter = ({ height = 18, width = 18 }) => (
  <TwitterSvg height={height || 18} width={width || 18} />
);

export default Twitter;
