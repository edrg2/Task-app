import { Outlet } from "react-router-dom";
import MobilePageLayout from "./MobilePageLayout";
import DesktopPageLayout from "./DesktopPageLayout";

import RoundBtn from "../../../components/ui/RoundBtn";

export default function ViewLayout() {
  const viewActionSlot = (
    <>
      <RoundBtn icon="up-down" aria-label="排序" size="sm" />
      <RoundBtn icon="filter" aria-label="篩選" size="sm" />
    </>
  );

  return (
    <>
      <div className="block md:hidden h-full">
        {/* 手機頂部功能列 */}
        <MobilePageLayout>
          <Outlet />
        </MobilePageLayout>
      </div>
      <div className="hidden md:block h-full">
        {/* 電腦頂部功能列 */}
        <DesktopPageLayout>
          <Outlet />
        </DesktopPageLayout>
      </div>
    </>
  );
}
