import React from "react";
import { Stack, Box } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// bosh sahifadagi qidiruv qatori. Hozircha faqat ko'rinishi bor, bosilganda ishlashi keyingi darslarda qo'shiladi.
const HeaderFilter = () => {
  return (
    <>
      <Stack className={"search-box"}>
        <Stack className={"select-box"}>
          {/* "box on": on klassi tanlangan (oq) holatni ko'rsatadi */}
          <Box component={"div"} className={"box on"}>
            <span>Location</span>
            <ExpandMoreIcon />
          </Box>
          <Box className={"box"}>
            <span>Property type</span>
            <ExpandMoreIcon />
          </Box>
          <Box className={"box"}>
            <span>7 Rooms</span>
            <ExpandMoreIcon />
          </Box>
        </Stack>
        <Stack className={"search-box-other"}>
          <Box className={"advanced-filter"}>
            <img src="/img/icons/tune.svg" alt="" />
            <span>Advanced</span>
          </Box>
          <Box className={"search-btn"}>
            <img src="/img/icons/search_white.svg" alt="" />
          </Box>
        </Stack>
      </Stack>
    </>
  );
};

export default HeaderFilter;
