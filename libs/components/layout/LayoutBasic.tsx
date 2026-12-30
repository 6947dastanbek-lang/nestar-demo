import { Stack } from "@mui/material";
import Head from "next/head";
import Top from "../Top";
import Footer from "../Footer";
import useDeviceDetect from "../../hooks/useDeviceDetect";

// HOC (Higher Order Component): sahifani oladi, atrofiga Top va Footer qo'shib qaytaradi.
// Bu layout qolgan hamma sahifalar uchun.
// vaqtinchalik rangli "Header" va "Footer" o'rniga haqiqiy komponentlar qo'yildi
const withLayoutBasic = (Component: any) => {
  return (props: any) => {
    const device = useDeviceDetect();

    // id boshqa ("mobile-wrap"), shuning uchun scss/mobile uslublari ishlaydi, scss/pc niki ishlamaydi
    if (device === "mobile") {
      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="mobile-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack id={"main"}>
              <Component {...props} />
            </Stack>

            <Stack id={"footer"}>
              <Footer />
            </Stack>
          </Stack>
        </>
      );
    } else {
      return (
        <>
          <Head>
            <title>Nestar</title>
          </Head>
          <Stack id="pc-wrap">
            <Stack id={"top"}>
              <Top />
            </Stack>

            <Stack
              className={"header-basic"}
              style={{
                backgroundImage: `url(/img/banner/properties.png)`,
                backgroundSize: "cover",
                boxShadow: "inset 10px 40px 150px 40px rgb(24 22 36)",
              }}
            >
              <Stack className={"container"}>
                <strong>Search</strong>
                <span>We are glad to see you again!</span>
              </Stack>
            </Stack>

            <Stack id={"main"}>
              <Component {...props} />
            </Stack>

            <Stack id={"footer"}>
              <Footer />
            </Stack>
          </Stack>
        </>
      );
    }
  };
};

export default withLayoutBasic;
