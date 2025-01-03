import type { ThemeConfig } from 'antd';

const theme: ThemeConfig = {
  token: {
    colorPrimary: "#181818",
    borderRadius: 14,
  },
  components: {
    Button: {
      defaultBorderColor: "#181818",
      fontFamily: "inter"
    },
    Input: {
      hoverBorderColor: "#181818",
      borderRadius: 20,
    }
  },
};

export default theme;