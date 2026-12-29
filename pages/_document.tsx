import { Html, Head, Main, NextScript } from "next/document";

//_document faqat SERVERDA ishlaydi, HTML skeletini beradi.
// Shuning uchun bu yerda onClick, useState ishlamaydi. SEO teglari uchun yaxshi joy.
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="title" content="Nestar Demo" />
        <meta name="robots" content="index,follow" />
        {/* XATO (ustoz kodi): fayl .svg, type esa png deyilgan. To'g'risi: type="image/svg+xml" */}
        <link rel="icon" type="image/png" href="/img/logo/favicon.svg" />

        {/* SEO */}
        {/* XATO (ustoz kodi): standart nomi "keyword" emas, "keywords" */}
        <meta
          name="keyword"
          content={"nestar, nestar.uz, devex mern, mern nestjs fullstack"}
        />
        <meta
          name="description"
          content={
            "Buy and sell properties anywhere anytime in South Korea. | " +
            "Покупайте и продавайте недвижимость в любой точке Южной Кореи в любое время. | " +
            "대한민국 언제 어디서나 부동산을 사고팔 수 있습니다."
          }
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
