import React from "react";
import { Stack, Typography } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Link from "next/link";

// /property sahifasidagi bitta uy kartasi. Ma'lumotlar hozircha qo'lda yozilgan.
const PropertyCard = () => {
  // Bosilganda /property/detail?id=test123 ochiladi. detail sahifa qaysi uyni ko'rsatishni shu id dan biladi.
  // id hozircha qo'lda yozilgan, keyin backenddan kelgan property._id bo'ladi.
  const detailLink = { pathname: "/property/detail", query: { id: "test123" } };

  return (
    <Stack className="card-config">
      <Stack className="top">
        <Link href={detailLink}>
          <img src="/img/banner/header1.svg" alt="" />
        </Link>
        <Stack className="top-badge" direction={"row"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <Typography>TOP</Typography>
        </Stack>
        <Stack className="price-box">
          <Typography>$250000</Typography>
        </Stack>
      </Stack>
      <Stack className="bottom">
        <Stack className="name-address">
          <Stack className="name">
            <Link href={detailLink}>
              <Typography>Kingstone Apartments</Typography>
            </Link>
          </Stack>
          <Stack className="address">
            <Typography>Busan, City Center 200 - 5</Typography>
          </Stack>
        </Stack>
        <Stack className="options">
          <Stack className="option">
            <img src="/img/icons/bed.svg" alt="" />
            <Typography>2 bed</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/room.svg" alt="" />
            <Typography>7 room</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/expand.svg" alt="" />
            <Typography>170 m2</Typography>
          </Stack>
        </Stack>
        <Stack className="divider"></Stack>
        <Stack className="type-buttons">
          <Stack className="type">
            <Typography sx={{ fontWeight: 500, fontSize: "13px" }}>
              Rent
            </Typography>
            <Typography sx={{ fontWeight: 500, fontSize: "13px" }}>
              Barter
            </Typography>
          </Stack>
          <Stack className="buttons">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">100</Typography>
            <IconButton color={"default"}>
              <FavoriteIcon color="primary" />
            </IconButton>
            <Typography className="view-cnt">20</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
