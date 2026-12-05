import type {
  FiltresSignalement,
  Quartier,
  Signalement,
  StatusSignalement,
} from "../../domain/signalement";
import { STATUS_LABELS, formatDate } from "../utils/format";

interface SignalementListProps {
  items: Signalement[];
  count: number;
  loading: boolean;
  error: string | null;
  filtres: FiltresSignalement;
  selectedId: number | null;
  onChangeFiltres: (next: FiltresSignalement) => void;
  onSelectSignalement: (id: number) => void;
  onRetry: () => void;
}

const STATUS_PILLS: Array<{ value: StatusSignalement | undefined; label: string }> = [
  { value: undefined, label: "Tous" },
  { value: "submitted", label: "Nouveau" },
  { value: "in_progress", label: "En cours" },
  { value: "resolved", label: "Terminé" },
  { value: "rejected", label: "Rejeté" },
];

const QUARTIERS: Quartier[] = ["Centre", "Nord", "Sud"];

export function SignalementList({
  items,
  count,
  loading,
  error,
  filtres,
  selectedId,
  onChangeFiltres,
  onSelectSignalement,
  onRetry,
}: SignalementListProps) {
  function handleStatusClick(status: StatusSignalement | undefined) {
    onChangeFiltres({ ...filtres, status });
  }

  function handleDistrictChange(value: string) {
    onChangeFiltres({
      ...filtres,
      district: value ? (value as Quartier) : undefined,
    });
  }

  function handleSearchChange(value: string) {
    onChangeFiltres({
      ...filtres,
      q: value || undefined,
    });
  }

  return (
    <section className="panel-section" aria-labelledby="liste-heading">
      <div className="section-header">
        <h1 id="liste-heading" className="section-title">
          Liste des signalements :
        </h1>
        {!loading && !error && (
          <span className="count-chip">
            {count} signalement{count > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Filtres par statut (pilules fidèles à la maquette) */}
      <div className="status-pills" role="group" aria-label="Filtrer par statut">
        {STATUS_PILLS.map((pill) => {
          const isActive = filtres.status === pill.value;
          return (
            <button
              key={pill.label}
              type="button"
              className={`status-pill ${isActive ? "is-active" : ""}`}
              aria-pressed={isActive}
              onClick={() => handleStatusClick(pill.value)}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Filtres complémentaires : quartier + recherche */}
      <div className="extra-filters">
        <label className="filter-field">
          <span className="sr-only">Filtrer par quartier</span>
          <select
            className="filter-select"
            value={filtres.district ?? ""}
            onChange={(e) => handleDistrictChange(e.target.value)}
          >
            <option value="">Tous les quartiers</option>
            {QUARTIERS.map((quartier) => (
              <option key={quartier} value={quartier}>
                Quartier {quartier}
              </option>
            ))}
          </select>
        </label>

        <label className="filter-field filter-field--search">
          <span className="sr-only">Rechercher un signalement</span>
          <input
            type="search"
            className="filter-input"
            placeholder="Rechercher par titre ou référence (ex. SIG-001)…"
            value={filtres.q ?? ""}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </label>
      </div>

      {/* Carte encadrée or/ambre contenant les signalements */}
      <div className="gold-card list-card">
        {loading && (
          <p className="state-message" role="status">
            Chargement des signalements…
          </p>
        )}

        {!loading && error && (
          <div className="state-error" role="alert">
            <p>{error}</p>
            <button type="button" className="btn-secondary" onClick={onRetry}>
              Réessayer
            </button>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <p className="state-message">
            Aucun signalement ne correspond à ces filtres.
          </p>
        )}

        {!loading && !error && items.length > 0 && (
          <ul className="signalement-list">
            {items.map((item) => {
              const isSelected = selectedId === item.id;
              return (
                <li
                  key={item.id}
                  className={`signalement-row ${isSelected ? "is-selected" : ""}`}
                >
                  <div className="signalement-row__left">
                    <span className="signalement-row__title">{item.title}</span>
                    <div className="signalement-row__badges">
                      <span className={`status-badge status-badge--${item.status}`}>
                        {STATUS_LABELS[item.status]}
                      </span>
                      <span className="signalement-row__meta">
                        {item.reference} · {item.district}
                      </span>
                    </div>
                  </div>

                  <div className="signalement-row__right">
                    <span className="signalement-row__date">
                      {formatDate(item.createdAt)}
                    </span>
                    <button
                      type="button"
                      className="btn-details"
                      onClick={() => onSelectSignalement(item.id)}
                    >
                      Détails
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
