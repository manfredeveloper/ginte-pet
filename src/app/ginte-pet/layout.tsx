import { GintePetFooter, GintePetHeader } from '@/features/ginte-pet';

export default function GintePetLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <GintePetHeader />
      <main className="flex-1">{children}</main>
      <GintePetFooter />
    </div>
  );
}
