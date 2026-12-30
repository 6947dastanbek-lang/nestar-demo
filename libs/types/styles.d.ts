// Lets TypeScript accept side-effect style imports, e.g. import "../scss/app.scss"
declare module "*.scss";
// Swiper's style paths have no .css extension, so they need their own declarations
declare module "swiper/css";
declare module "swiper/css/*";
