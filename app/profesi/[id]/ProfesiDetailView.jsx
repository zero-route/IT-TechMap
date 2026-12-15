import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "../../../src/components/common/Navbar";
import Footer from "../../../src/components/common/Footer";
import ProfessionIcon from "../../../src/components/common/ProfessionIcon";
import { categoryGroups } from "../../../src/data/ProfessionData";
import { getTheme } from "../../../src/data/theme";

export default function ProfesiDetailView({ id }) {
  let profesi = null;
  let group = null;
  let number = "01";

  categoryGroups.forEach((item, index) => {
    const found = item.professions.find((p) => p.id === id);
    if (found) {
      profesi = found;
      group = item;
      number = String(index + 1).padStart(2, "0");
    }
  });

  if (!profesi) {
    return (
      <div className="shell">
        <Navbar />
        <main className="page-width detail">
          <div className="empty">
            <p>Profesi tidak ditemukan.</p>
            <Link href="/">Kembali ke beranda</Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const theme = getTheme(group.id);
  const tasks = profesi.tasks || [];
  const levels = profesi.levels || [];
  const software = profesi.software || [];
  const hardware = profesi.hardware || [];

  return (
    <div className="shell" style={{ "--accent": theme.accent }}>
      <Navbar />
      <main className="page-width detail">
        <Link href="/" className="back"><ArrowLeft size={16} /> Semua profesi</Link>

        <header className="detail-head">
          <span className="tile tile-lg"><ProfessionIcon id={profesi.id} size={36} /></span>
          <p className="kicker"><i className="group-dot" /> {theme.title.toUpperCase()} · {number}</p>
          <h1>{profesi.name}</h1>
          <p className="lead">{profesi.summary}</p>
        </header>

        {tasks.length > 0 && (
          <section className="block">
            <h2 className="block-title">TUGAS HARIAN</h2>
            <ol className="tasks">
              {tasks.map((task, index) => (
                <li key={index}>
                  <span className="task-num">{String(index + 1).padStart(2, "0")}</span>
                  <span>{task}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {levels.length > 0 && (
          <section className="block">
            <h2 className="block-title">JENJANG KARIER</h2>
            <ol className="levels">
              {levels.map((level, index) => (
                <li key={index}>
                  <span className="level-track">
                    <i className={`level-dot ${index === levels.length - 1 ? "level-dot-end" : ""}`} />
                    <b />
                  </span>
                  <small>LV {index + 1}</small>
                  <strong>{level}</strong>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="tools">
          {software.length > 0 && (
            <section className="block">
              <h2 className="block-title">SOFTWARE</h2>
              <ul className="list">
                {software.map((item, index) => (
                  <li key={index}>
                    <strong>{item.name}</strong>
                    <small>{item.purpose}</small>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {hardware.length > 0 && (
            <section className="block">
              <h2 className="block-title">HARDWARE</h2>
              <ul className="list">
                {hardware.map((item, index) => (
                  <li key={index}>
                    <strong>{item.name}</strong>
                    <small>{item.purpose}</small>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
