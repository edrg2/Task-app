export default function DesktopPageLayout({ children }) {
  return (
    <div className="h-full p-6">
      {/* 
        我們在這裡不直接放 Title, Search, Filters
        而是讓頁面自己去組合它們。
        這個 Layout 只提供一個插槽 (children)
        但我們可以預留出其他插槽的位置
      */}
      {children}
    </div>
  );
}

// import { useState } from "react";
// import { Link } from "react-router-dom";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import "../../../utils/fontawesome";

// export default function DesktopHeader({ title, actionSlot }) {
//   const [searchTerm, setSearchTerm] = useState("");

//   const handleSearch = () => {
//     if (!searchTerm.trim()) return;
//     console.log("正在執行桌面板搜尋:", searchTerm);
//   };

//   const handleKeyDown = (event) => {
//     if (event.key === "Enter") {
//       handleSearch();
//     }
//   };

//   return (
//     <header className="flex h-20 items-center justify-between gap-8 border-b border-gray-200 bg-white px-6">
//       {/* 左側：標題 */}
//       <h1 className="text-3xl font-bold text-gray-900">{title}</h1>

//       {/* 右側：搜尋和操作按鈕 */}
//       <div className="flex flex-1 items-center justify-end gap-4">
//         {/* 搜尋框 */}
//         <div className="relative w-full max-w-xs">
//           <input
//             type="text"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             onKeyDown={handleKeyDown}
//             placeholder="搜尋任務..."
//             className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 pl-10 text-sm focus:border-blue-500 focus:ring-blue-500"
//           />
//           <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
//             <FontAwesomeIcon icon="search" className="text-gray-400" />
//           </div>
//         </div>

//         {/* 操作按鈕插槽 */}
//         {actionSlot && (
//           <div className="flex items-center gap-2">{actionSlot}</div>
//         )}
//       </div>
//     </header>
//   );
// }
