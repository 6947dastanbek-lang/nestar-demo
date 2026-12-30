import React from "react";
import { Stack, Box, Divider, Typography } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

// bitta karta. Ma'lumotlar hozircha qo'lda yozilgan, keyin backenddan keladi.
const PopularPropertyCard = () => {
  return (
    <Stack className="popular-card-box">
      <Box
        component={"div"}
        className={"card-img"}
        style={{
          backgroundImage: `url("/img/banner/types/villa.webp")`,
        }}
      >
        <Box component={"div"} className={"status"}>
          <img src="/img/icons/electricity.svg" alt="" />
          <span>top</span>
        </Box>
        <div className={"price"}>$250000</div>
      </Box>
      <Box component={"div"} className={"info"}>
        <strong className={"title"}>Kingston Villa</strong>
        <p className={"desc"}>no description</p>
        <div className={"options"}>
          <div>
            <img src="/img/icons/bed.svg" alt="" />
            <span>2 bed</span>
          </div>
          <div>
            <img src="/img/icons/room.svg" alt="" />
            <span>5 rooms</span>
          </div>
          <div>
            <img src="/img/icons/expand.svg" alt="" />
            <span>150 m2</span>
          </div>
        </div>
        <Divider sx={{ mt: "15px", mb: "17px" }} />
        <div className={"bott"}>
          <p>Rent</p>
          <div className="view-like-box">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">100</Typography>
            {/* like tugmasi. Qizil rang "like bosilgan" degani */}
            <IconButton color={"default"}>
              <FavoriteIcon style={{ color: "red" }} />
            </IconButton>
            <Typography className="view-cnt">100</Typography>
          </div>
        </div>
      </Box>
    </Stack>
  );
};

export default PopularPropertyCard;
