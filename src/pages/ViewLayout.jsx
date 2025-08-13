import { Link, Outlet } from "react-router-dom";

export default function ViewLayout() {
  return (
    <div className="p-4 md:p-6">
      <header className="mb-6">
        <nav className="flex items-center gap-2 border-b pb-2">
          {/* 導航連結 */}
          <Link to="today">今日</Link>
          <Link to="upcoming">將來</Link>
          <Link to="this-week">本週</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
