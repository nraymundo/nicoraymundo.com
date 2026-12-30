import { extendTheme } from "@chakra-ui/react";

const config = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  textStyles: {
    primary: {
      fontFamily: `'Texturina Variable', sans-serif`,
    },
    secondary: {
      fontFamily: `'Ubuntu', sans-serif`,
      fontWeight: 500,
    },
  },
  styles: {
    global: {
      body: {
        bg: "#F2F2F2",
        color: "#000000",
      },
    },
  },
});

export default theme;
