import { NavLink } from "react-router-dom";
import NavLinkField from "../../../components/common/AppNavLink";

const TabItems = [
  { path: "/view/today", icon: "sun", label: "今日" },
  { path: "/view/upcoming", icon: "cloud-sun", label: "將來" },
  {
    path: "/view/this-week",
    icon: "calendar-week",
    label: "本週",
  },
];

export default function MobileHeader() {
  return (
    <header className="flex gap-4">
      <button>漢堡選單</button>
      <nav>
        {TabItems.map((item) => {
          //   <NavLinkField />
        })}
      </nav>
      <button>{/* 搜尋按鈕，點擊按鈕時，nav消失，input入場並focus */}</button>
    </header>
  );
}
