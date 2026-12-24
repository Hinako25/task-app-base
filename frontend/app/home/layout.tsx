import SideNav from '@/app/ui/home/sidenav';
import HeaderNav from '@/app/ui/home/headernav';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:h-screen md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      {/* flex-1 で右側を残りの幅いっぱいに広げ、ヘッダーを横いっぱいにする */}
      <div className="flex min-w-0 flex-1 flex-col bg-gray-50">
        <HeaderNav />
        <div className="grow p-6 md:overflow-y-auto md:p-12">{children}</div>
      </div>
    </div>
  );
}
