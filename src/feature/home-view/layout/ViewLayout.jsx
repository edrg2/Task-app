import { Outlet } from "react-router-dom";
import MobileHeader from "./MobileHeader";
import DesktopHeader from "./DesktopHeader";

export default function ViewLayout() {
  return (
    <div className="flex flex-col">
      <div className="block md:hidden z-30">
        {/* 手機頂部功能列 */}
        <MobileHeader />
      </div>
      <div className="hidden md:block">
        {/* 電腦頂部功能列 */}
        <DesktopHeader />
      </div>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
