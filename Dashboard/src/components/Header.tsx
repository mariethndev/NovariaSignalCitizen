import { useState } from "react";
import logoImg from "../../../assets/logo.png";

export type DashboardTab = "signalements" | "statistiques";

interface HeaderProps {
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
}

export function Header({ activeTab, onSelectTab }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNavigate(tab: DashboardTab) {
    onSelectTab(tab);
    setMenuOpen(false);
  }

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <button
          type="button"
          className="app-header__brand"
          onClick={() => handleNavigate("signalements")}
          aria-label="Retour à la liste des signalements"
        >
          <img
            src={logoImg}
            alt="Logo Novaria Signal Citizen"
            className="app-header__logo"
          />
          <span className="app-header__title">Novaria Signal · Agents</span>
        </button>

        <button
          type="button"
          className="app-header__burger"
          aria-expanded={menuOpen}
          aria-controls="dashboard-nav"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="burger-line" />
          <span className="burger-line" />
          <span className="burger-line" />
        </button>

        <nav
          id="dashboard-nav"
          className={`app-header__nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Navigation principale"
        >
          <button
            type="button"
            className={`nav-link ${activeTab === "signalements" ? "is-active" : ""}`}
            aria-current={activeTab === "signalements" ? "page" : undefined}
            onClick={() => handleNavigate("signalements")}
          >
            Liste des signalements
          </button>
          <button
            type="button"
            className={`nav-link ${activeTab === "statistiques" ? "is-active" : ""}`}
            aria-current={activeTab === "statistiques" ? "page" : undefined}
            onClick={() => handleNavigate("statistiques")}
          >
            Statistiques
          </button>
          <a href="http://127.0.0.1:8080" className="nav-link">
            Accueil citoyen
          </a>
        </nav>
      </div>
    </header>
  );
}
