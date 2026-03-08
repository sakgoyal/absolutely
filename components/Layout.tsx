import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Layout() {
  return (
    <div className="flex h-screen w-full bg-[#f5f5f5] text-zinc-900 font-sans overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-[#f5f5f5]">
        <div className="mx-auto max-w-7xl p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
