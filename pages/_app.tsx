import type { AppProps } from "next/app";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { light } from "../scss/MaterialTheme";
import { useState } from "react";
import { ApolloProvider } from "@apollo/client";
import client from "../apollo/client";

// umumiy SCSS fayllar faqat _app.tsx ichida ulanadi
import "../scss/app.scss";
import "../scss/pc/main.scss";
import "../scss/mobile/main.scss";

// _app hamma sahifani o'rab turadi. Shuning uchun umumiy narsalar (tema, keyin Redux, Socket) shu yerga qo'yiladi.
// Bu fayl serverda ham, brauzerda ham ishlaydi.
export default function App({ Component, pageProps }: AppProps) {
  // (Ustazda basqasha): createTheme(light) har renderda qaytadan ishlaydi, natijasi esa tashlab yuboriladi.
  // To'g'risi: useState(() => createTheme(light))
  // @ts-ignore  (sababi: temada body3, subtitle3 kabi MUI bilmaydigan nomlar bor)
  const [theme, setTheme] = useState(() => createTheme(light));

  // Socket.io, Redux, Mui, Apollo Client ...
  return (
    // ApolloProvider ichidagi hamma sahifa useQuery ishlata oladi
    <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        {/* CssBaseline brauzerning standart uslublarini tozalaydi (margin va h.k.) */}
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </ApolloProvider>
  );
}
