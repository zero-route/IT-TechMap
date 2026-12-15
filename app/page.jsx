"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Search, X } from "lucide-react";
import { categoryGroups } from "../src/data/ProfessionData";
import { getTheme } from "../src/data/theme";
import Navbar from "../src/components/common/Navbar";
import Footer from "../src/components/common/Footer";
import ProfessionIcon from "../src/components/common/ProfessionIcon";

const INITIAL_GROUPS = 3;

export default function Home() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const normalized = query.trim().toLowerCase();
  const total = categoryGroups.reduce((sum, group) => sum + group.professions.length, 0);

  const groups = useMemo(() => {
    return categoryGroups
      .map((group, index) => ({ ...group, number: String(index + 1).padStart(2, "0"), theme: getTheme(group.id) }))
      .filter((group) => active === "all" || group.id === active)
      .map((group) => ({
        ...group,
        professions: group.professions.filter(
          (item) =>
            !normalized ||
            `${item.name} ${item.summary} ${group.theme.title}`.toLowerCase().includes(normalized)
        ),
      }))
      .filter((group) => group.professions.length > 0);
  }, [normalized, active]);

  const limited = active === "all" && !normalized && !expanded;
  const visible = limited ? groups.slice(0, INITIAL_GROUPS) : groups;
  const hidden = groups.length - visible.length;

  return (
    <div className="shell">
      <Navbar />
      <main>
        <section className="page-width hero">
          <div className="hero-copy">
            <p className="eyebrow">PETA PROFESI IT · {categoryGroups.length} BIDANG</p>
            <h1>Temukan tempatmu di dunia IT.</h1>
            <p className="lead">Kenali profesi teknologi, tugas hariannya, dan alat yang dipakai di lapangan.</p>
            <label className="search">
              <Search size={18} aria-hidden="true" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari profesi atau bidang"
                aria-label="Cari profesi atau bidang"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Hapus pencarian">
                  <X size={16} />
                </button>
              )}
            </label>
          </div>

          <div className="atlas" aria-label="Peta bidang">
            {categoryGroups.map((group) => {
              const theme = getTheme(group.id);
              return (
                <button
                  type="button"
                  key={group.id}
                  className="atlas-tile"
                  style={{ "--accent": theme.accent }}
                  onClick={() => {
                    setQuery("");
                    setActive(group.id);
                    document.getElementById("direktori")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <ProfessionIcon id={group.professions[0].id} size={22} />
                  <span>{theme.chip}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="page-width directory" id="direktori">
          <div className="chips" role="tablist" aria-label="Filter bidang">
            <button
              type="button"
              className={`chip ${active === "all" ? "chip-on" : ""}`}
              onClick={() => setActive("all")}
            >
              Semua
            </button>
            {categoryGroups.map((group) => {
              const theme = getTheme(group.id);
              return (
                <button
                  type="button"
                  key={group.id}
                  className={`chip ${active === group.id ? "chip-on" : ""}`}
                  style={{ "--accent": theme.accent }}
                  onClick={() => setActive(group.id)}
                >
                  <i className="chip-dot" />
                  {theme.chip}
                </button>
              );
            })}
          </div>

          <div className="directory-head">
            <h2>Direktori profesi</h2>
            <span className="mono-note">{total} profesi · {categoryGroups.length} bidang</span>
          </div>

          {visible.map((group) => (
            <section className="group" id={group.id} key={group.id} style={{ "--accent": group.theme.accent }}>
              <div className="group-head">
                <i className="group-dot" />
                <span className="group-num">{group.number}</span>
                <h3>{group.theme.title}</h3>
                <span className="group-line" />
                <span className="group-count">{group.professions.length} profesi</span>
              </div>
              <div className="cards">
                {group.professions.map((item) => (
                  <Link className="card" href={`/profesi/${item.id}`} key={item.id}>
                    <span className="tile"><ProfessionIcon id={item.id} size={22} /></span>
                    <span className="card-body">
                      <strong>{item.name}</strong>
                      <small>{item.summary}</small>
                    </span>
                    <ArrowRight className="card-arrow" size={16} />
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {visible.length === 0 && (
            <div className="empty">
              <p>Tidak ada profesi yang cocok.</p>
              <button type="button" onClick={() => { setQuery(""); setActive("all"); }}>Hapus filter</button>
            </div>
          )}

          {hidden > 0 && (
            <button type="button" className="more" onClick={() => setExpanded(true)}>
              {hidden} bidang lainnya <ArrowDown size={16} />
            </button>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
