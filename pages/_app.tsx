import type { AppProps } from "next/app";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { light } from "../scss/MaterialTheme";
import { useState } from "react";

// _app hamma sahifani o'rab turadi. Shuning uchun umumiy narsalar (tema, keyin Redux, Socket) shu yerga qo'yiladi.
// Bu fayl serverda ham, brauzerda ham ishlaydi.
export default function App({ Component, pageProps }: AppProps) {
  // XATO (ustoz kodi): createTheme(light) har renderda qaytadan ishlaydi, natijasi esa tashlab yuboriladi.
  // To'g'risi: useState(() => createTheme(light))
  // @ts-ignore  (sababi: temada body3, subtitle3 kabi MUI bilmaydigan nomlar bor)
  const [theme, setTheme] = useState(createTheme(light));

  // Socket.io, Redux, Mui ...
  return (
    <ThemeProvider theme={theme}>
      {/* CssBaseline brauzerning standart uslublarini tozalaydi (margin va h.k.) */}
      <CssBaseline />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
