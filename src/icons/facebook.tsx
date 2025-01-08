const FacebookSvg = ({ height = 18, width = 18 }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 10 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3.07435 17.6362V9.72246H0.398438V6.63832H3.07435V4.36386C3.07435 1.72436 4.6942 0.287109 7.06011 0.287109C8.19341 0.287109 9.16742 0.371083 9.45127 0.408616V3.16704L7.81038 3.16778C6.52367 3.16778 6.27453 3.77629 6.27453 4.66923V6.63832H9.34322L8.94366 9.72246H6.27452V17.6362H3.07435Z"
      fill="currentColor"
    />
  </svg>
);

const Facebook = ({ height = 18, width = 18 }) => (
  <FacebookSvg height={height || 18} width={width || 18} />
);

export default Facebook;
