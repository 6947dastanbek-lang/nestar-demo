import { useEffect, useState } from "react";

// foydalanuvchi telefondami yoki kompyuterdami, shuni aniqlaydigan hook.
// Birinchi renderda har doim "desktop" bo'ladi, chunki serverda navigator yo'q. Haqiqiy javob useEffect ichida (brauzerda) keladi.
const useDeviceDetect = (): string => {
  const [device, setDevice] = useState<string>("desktop");

  useEffect(() => {
    const userAgent = navigator.userAgent;
    const isMobile =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        userAgent
      );
    setDevice(isMobile ? "mobile" : "desktop");
    // (Ustazda basqasha): [device] ortiqcha, telefonda effekt ikki marta ishlaydi. userAgent o'zgarmaydi, shuning uchun [] yetarli.
  }, [device]);

  return device;
};

export default useDeviceDetect;
