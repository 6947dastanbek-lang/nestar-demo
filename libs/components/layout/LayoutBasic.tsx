import { Stack } from "@mui/material";
import Head from "next/head";

//  HOC (Higher Order Component): sahifani oladi, atrofiga Header va Footer qo'shib qaytaradi.
// Bu layout qolgan hamma sahifalar uchun.
const withLayoutBasic = (Component: any) => {
  return (props: any) => {
    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>
        <Stack id="pc-wrap">
          <Stack sx={{ background: "#81c784" }}>Header Basic</Stack>

          <Stack id={"main"}>
            <Component {...props} />
          </Stack>

          <Stack sx={{ background: "#a1887f" }}>Footer</Stack>
        </Stack>
      </>
    );
  };
};

export default withLayoutBasic;
