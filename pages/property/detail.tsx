import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Stack } from "@mui/material";
import { NextPage } from "next";

// Manzil: /property/detail
// darsda bu [productId]/index.tsx edi: useRouter().query orqali id olinardi.keyingi sabaqta ustoz oni detail.tsx ga almashtirdi.
const PropertyDetail: NextPage = () => {
  const device = useDeviceDetect();

  if (device === "mobile") {
    return <Stack>PROPERTY DETAIL MOBILE</Stack>;
  } else {
    return (
      <div style={{ margin: "20px 0" }}>
        <Stack className="container">PROPERTY DETAIL</Stack>
      </div>
    );
  }
};

export default withLayoutBasic(PropertyDetail);
