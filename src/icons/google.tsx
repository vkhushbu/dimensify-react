const GoogleLogoSvg = ({ height = 18, width = 18 }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 17 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M16.012 8.18226C16.012 7.61499 15.9611 7.06953 15.8666 6.5459H8.33203V9.64044H12.6375C12.452 10.6404 11.8884 11.4877 11.0411 12.055V14.0623H13.6266C15.1393 12.6695 16.012 10.6186 16.012 8.18226Z"
      fill="currentColor"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M8.33268 15.9995C10.4927 15.9995 12.3036 15.2832 13.6272 14.0613L11.0418 12.0541C10.3254 12.5341 9.40905 12.8177 8.33268 12.8177C6.24905 12.8177 4.48541 11.4104 3.85632 9.51953H1.18359V11.5923C2.49996 14.2068 5.20541 15.9995 8.33268 15.9995Z"
      fill="currentColor"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M3.85567 9.51995C3.69567 9.03995 3.60476 8.52723 3.60476 7.99995C3.60476 7.47268 3.69567 6.95995 3.85567 6.47995V4.40723H1.18294C0.641122 5.48723 0.332031 6.70904 0.332031 7.99995C0.332031 9.29086 0.641122 10.5127 1.18294 11.5927L3.85567 9.51995Z"
      fill="currentColor"
    />
    <path
      fill-rule="evenodd"
      clip-rule="evenodd"
      d="M8.33268 3.18182C9.50723 3.18182 10.5618 3.58545 11.3909 4.37818L13.6854 2.08364C12.3 0.792727 10.489 0 8.33268 0C5.20541 0 2.49996 1.79273 1.18359 4.40727L3.85632 6.48C4.48541 4.58909 6.24905 3.18182 8.33268 3.18182Z"
      fill="currentColor"
    />
  </svg>
);

const GoogleLogo = ({ height = 18, width = 18 }) => (
  <GoogleLogoSvg height={height || 18} width={width || 18} />
);

export default GoogleLogo;
