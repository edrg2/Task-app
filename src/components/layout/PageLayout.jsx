import { Outlet, useMatches } from "react-router-dom";
import MobileHeader from "../common/PageMobileHeader";

export default function ViewLayout() {
  const matches = useMatches();
  const currentRoute = matches.findLast((match) => match.handle);

  const ActionSlot = currentRoute?.handle?.ActionSlot;
  const actionSlotInstance = ActionSlot ? <ActionSlot /> : null;

  return (
    <>
      <div className="flex flex-col h-full md:hidden">
        {/* 手機頂部功能列 */}
        <MobileHeader actionSlot={actionSlotInstance} />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      <div className="hidden md:block h-full">
        {/* 電腦Grid網格功能欄 */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </>
  );
}
