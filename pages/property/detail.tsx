import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Container } from "@mui/material";
import { NextPage } from "next";

// Manzil: /property/detail
// darsda bu [productId]/index.tsx edi: useRouter().query orqali id olinardi.keyingi sabaqta ustoz oni detail.tsx ga almashtirdi.
const PropertyDetail: NextPage = () => {
  return <Container>PROPERTY DETAIL</Container>;
};

export default withLayoutBasic(PropertyDetail);
