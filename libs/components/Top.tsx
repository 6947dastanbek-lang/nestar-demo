import { Logout } from "@mui/icons-material";
import { Box, Menu, MenuItem, Stack } from "@mui/material";
import Link from "next/link";
import useDeviceDetect from "../hooks/useDeviceDetect";

// yuqoridagi menyu. Ikkala layout ham shu bitta komponentni ishlatadi.
const Top = () => {
  const device = useDeviceDetect();

  // telefonda oddiy menyu, kompyuterda to'liq menyu
  if (device === "mobile") {
    return (
      <Stack className={"navbar"}>
        <Link href={"/"}>
          <div>Home</div>
        </Link>
        <Link href={"/property"}>
          <div>Properties</div>
        </Link>
        <Link href={"/agent"}>
          <div>Agents</div>
        </Link>
        <Link href={"/community?articleCategory=FREE"}>
          <div>Community</div>
        </Link>
        <Link href={"/cs"}>
          <div>CS</div>
        </Link>
      </Stack>
    );
  } else {
    return (
      <Stack className={"navbar"}>
        <Stack className={"navbar-main"}>
          <Stack className={"container"}>
            <Box component={"div"} className={"logo-box"}>
              <Link href={"/"}>
                <img src="/img/logo/logoWhite.svg" alt="" />
              </Link>
            </Box>
            {/* Link sahifani qayta yuklamasdan almashtiradi, oddiy <a> esa butun sahifani qayta yuklaydi */}
            <Box component={"div"} className={"router-box"}>
              <Link href={"/"}>
                <div>Home</div>
              </Link>
              <Link href={"/property"}>
                <div>Properties</div>
              </Link>
              <Link href={"/agent"}>
                <div>Agents</div>
              </Link>
              <Link href={"/community?articleCategory=FREE"}>
                <div>Community</div>
              </Link>
              <Link href={"/cs"}>
                <div>CS</div>
              </Link>
            </Box>
            <Box component={"div"} className={"user-box"}>
              <div className={"login-user"}>
                <img src="/img/profile/defaultUser.svg" alt="" />
              </div>
              {/* Logout menyusi. open={false}, shuning uchun hozir ko'rinmaydi. Login darsida ochiladigan bo'ladi. */}
              <Menu id="basic-menu" sx={{ mt: "5px" }} open={false}>
                <MenuItem>
                  <Logout
                    fontSize="small"
                    style={{ color: "blue", marginRight: "10px" }}
                  />
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Stack>
        </Stack>
      </Stack>
    );
  }
};

export default Top;
