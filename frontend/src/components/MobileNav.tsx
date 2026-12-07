import { IndianRupee, LayoutDashboard, Sparkles, Users } from 'lucide-react';

export function MobileNav() {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface border-t border-border-stone px-2 py-2 grid grid-cols-4 gap-1"
    >
      <a href="#workspace" className="flex flex-col items-center gap-0.5 py-1 text-primary-hover">
        <LayoutDashboard className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-label text-[11px]">Command</span>
      </a>
      <a href="#content-studio" className="flex flex-col items-center gap-0.5 py-1 text-on-surface-muted">
        <Sparkles className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-label text-[11px]">Studio</span>
      </a>
      <a href="#segments-festivals" className="flex flex-col items-center gap-0.5 py-1 text-on-surface-muted">
        <Users className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-label text-[11px]">Segments</span>
      </a>
      <a href="#pricing" className="flex flex-col items-center gap-0.5 py-1 text-on-surface-muted">
        <IndianRupee className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        <span className="font-label text-[11px]">Pricing</span>
      </a>
    </nav>
  );
}
