import { useEffect } from "react";
import { useSystemSettingStore } from "../store/systemSettingStore";

const useDynamicFavicon = () => {
  const { fetchSetting } = useSystemSettingStore();

  useEffect(() => {
    const load = async () => {
      const data = await fetchSetting();
      if (data?.logo) {
        const faviconLink = document.querySelector("link[rel~='icon']");
        if (faviconLink) {
          faviconLink.setAttribute("href", data.logo);
        } else {
          const newLink = document.createElement("link");
          newLink.rel = "icon";
          newLink.href = data.logo;
          document.head.appendChild(newLink);
        }
      }
    };
    load();
  }, []);
};

export default useDynamicFavicon;
