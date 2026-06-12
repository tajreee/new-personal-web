import { ProfileSidebar } from "./ProfileSidebar";
import { RightRail } from "./RightRail";
import { MobileNav } from "./MobileNav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <MobileNav />
      <div className="mx-auto w-full max-w-[1680px] px-4 py-4 lg:px-6 lg:py-6 2xl:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)_320px]">
          {/* Left sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <ProfileSidebar />
            </div>
          </aside>

          {/* Main feed */}
          <main className="min-w-0">{children}</main>

          {/* Right rail */}
          <aside className="hidden xl:block">
            <div className="sticky top-6">
              <RightRail />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
