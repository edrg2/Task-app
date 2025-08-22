import { Outlet, useMatches } from "react-router-dom";
import MobileHeader from "../common/PageMobileHeader";

export default function PageLayout() {
  // 搜尋自身路徑，查找最後帶有 handle 屬性的值
  const matches = useMatches();
  const routeConfig = matches.findLast((match) => match.handle?.config)?.handle
    .config;
  const { tabs = [], searchPlaceholder = "搜尋..." } = routeConfig || {};

  const handleViewSearch = (query) => {
    console.log("搜尋:", query);
  };

  const handleSortBtnClick = () => {
    console.log("彈出 Sort 視窗");
  };

  const handleFilterBtnClick = () => {
    console.log("彈出 Filter 視窗");
  };

  return (
    <>
      <div
        className="flex flex-col h-full md:hidden"
        data-testid="mobile-layout"
      >
        {/* 手機頂部功能列 */}
        <MobileHeader
          tabs={tabs}
          onSearch={handleViewSearch}
          searchPlaceholder={searchPlaceholder}
          onSortClick={handleSortBtnClick}
          onFilterClick={handleFilterBtnClick}
          data-testid="pageMobileHeader"
        />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
      <div className="hidden md:block h-full" data-testid="desktop-layout">
        {/* 電腦Grid網格功能欄 */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </>
  );
}
