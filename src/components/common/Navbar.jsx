import Link from "next/link";
import { Network } from "lucide-react";
import { categoryGroups } from "../../data/ProfessionData";

export default function Navbar() {
  const total = categoryGroups.reduce((sum, group) => sum + group.professions.length, 0);

  return (
    <header className="topbar">
      <div className="page-width topbar-inner">
        <Link href="/" className="brand">
          <span className="brand-mark"><Network size={20} strokeWidth={1.75} /></span>
          <span className="brand-name">TechMap</span>
        </Link>
        <span className="topbar-count">{total} profesi</span>
      </div>
    </header>
  );
}
