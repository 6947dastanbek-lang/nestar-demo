import React, { useState } from "react";
import { Stack, Box } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper";
import TopPropertyCard from "./TopPropertyCard";

// Swiper kartalarni yonga suradi. nextEl, prevEl va el pastdagi tugmalarning klass nomlari.
// [1, 2, 3 ...] vaqtinchalik ma'lumot: nechta son bo'lsa, shuncha karta chiqadi.
// (Ustazda basqasha): ustoz modules={[Navigation, Pagination]} ni yozmagan, shuning uchun strelkalar va nuqtalar ishlamaydi. Bu yerda qo'shildi.
const TopProperties = ({ initialInput = [1, 2, 3, 4, 5, 6, 7] }: any) => {
  const [topProperties, setTopProperties] = useState<number[]>(initialInput);

  return (
    <Stack className={"top-properties"}>
      <Stack className={"container"}>
        <Stack className={"info-box"}>
          <Box component={"div"} className={"left"}>
            <span>Top properties</span>
            <p>Check out our Top Properties</p>
          </Box>
          <Box component={"div"} className={"right"}>
            <div className={"pagination-box"}>
              <WestIcon className={"swiper-top-prev"} />
              <div className={"swiper-top-pagination"}></div>
              <EastIcon className={"swiper-top-next"} />
            </div>
          </Box>
        </Stack>
        <Stack className={"card-box"}>
          <Swiper
            className={"top-property-swiper"}
            slidesPerView={"auto"}
            spaceBetween={15}
            modules={[Navigation, Pagination]}
            navigation={{
              nextEl: ".swiper-top-next",
              prevEl: ".swiper-top-prev",
            }}
            pagination={{
              el: ".swiper-top-pagination",
            }}
          >
            {topProperties.map((property, index) => {
              return (
                <SwiperSlide key={index} className={"top-property-slide"}>
                  <TopPropertyCard />
                </SwiperSlide>
              );
            })}
          </Swiper>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default TopProperties;
