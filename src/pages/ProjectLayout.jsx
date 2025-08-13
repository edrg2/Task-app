import { Link, Outlet } from "react-router-dom";

export default function ProjectLayout() {
  return (
    <div className="p-4 md:p-6">
      <header className="mb-6">
        <nav className="flex items-center gap-2 border-b pb-2">
          {/* 導航連結 */}
          <Link to="personal">個人</Link>
          <Link to="team">團隊</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
