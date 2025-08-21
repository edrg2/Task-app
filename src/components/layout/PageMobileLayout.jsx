import MobileHeader from "./PageMobileHeader";

export default function MobileViewLayout({ children }) {
  return (
    <div className="flex h-full flex-col">
      <MobileHeader /> {/* 你已經完成的 Header */}
      <main className="flex-1 overflow-y-auto p-6">
        {children} {/* 這裡就是 <Outlet /> */}
      </main>
    </div>
  );
}
