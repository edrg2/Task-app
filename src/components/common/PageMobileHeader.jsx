// PageLayout 子元件 上方功能列 ( home-view 首頁、project 主題頁 )
import { useState, useRef, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../utils/fontawesome";

import AppNavLink from "../ui/AppNavLink";
import RoundBtn from "../ui/RoundBtn";

export default function PageMobileHeader({
  tabs = [],
  onSearch,
  searchPlaceholder = "搜尋...",
  onSortClick,
  onFilterClick,
}) {
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef(null);

  // 接收來自 AppLayout 的 context
  const { toggleSideBar } = useOutletContext();

  useEffect(() => {
    if (isSearchActive && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchActive]);

  const handleSearch = () => {
    if (!searchTerm.trim()) return;
    if (onSearch && searchTerm.trim()) {
      onSearch(searchTerm);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <header className="flex h-16 items-center gap-4 px-4 overflow-hidden bg-background-white/70 backdrop-blur-xs">
      {isSearchActive ? (
        <motion.div
          key="go-Back"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <button
            onClick={() => setIsSearchActive(false)}
            aria-label="返回導覽"
            className="p-2 text-textcolor-light cursor-pointer"
          >
            <FontAwesomeIcon
              icon="arrow-left"
              size="xl"
              data-testid={`icon-arrow-left`}
            />
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="menu"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <button
            onClick={toggleSideBar}
            aria-label="打開主選單"
            className="p-2 text-textcolor-light cursor-pointer"
          >
            <FontAwesomeIcon icon="bars" size="xl" data-testid={`icon-bars`} />
          </button>
        </motion.div>
      )}

      <div className="flex-1">
        {isSearchActive ? (
          <motion.div
            key="search-input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative flex items-center gap-2"
          >
            <input
              ref={searchInputRef}
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={searchPlaceholder}
              className="w-full py-2 pl-4 rounded-xl bg-background-white text-lg outline-none"
            />
            <div className="absolute right-3 top-2 flex gap-2">
              <RoundBtn
                icon="up-down"
                onClick={onSortClick}
                aria-label="排序選單"
                size="sm"
              />
              <RoundBtn
                icon="filter"
                onClick={onFilterClick}
                aria-label="篩選選單"
                size="sm"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="nav-tabs"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex gap-2 px-4">
              {tabs.map((item) => (
                <AppNavLink
                  key={item.path}
                  path={item.path}
                  variant="mobileTab"
                  label={item.label}
                />
              ))}
            </nav>
          </motion.div>
        )}
      </div>

      <RoundBtn
        icon="search"
        onClick={isSearchActive ? handleSearch : () => setIsSearchActive(true)}
        size="lg"
        aria-label={isSearchActive ? "執行搜尋" : "開始搜尋"}
        className="text-textcolor-light cursor-pointer"
      />
    </header>
  );
}
