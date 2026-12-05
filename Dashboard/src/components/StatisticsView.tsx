import type {
  Quartier,
  Statistics,
  StatusSignalement,
} from "../../domain/signalement";
import { STATUS_LABELS, formatDateTime } from "../utils/format";

interface StatisticsViewProps {
  data: Statistics | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const STATUS_ORDER: StatusSignalement[] = [
  "submitted",
  "in_progress",
  "resolved",
  "rejected",
];

const DISTRICT_ORDER: Quartier[] = ["Centre", "Nord", "Sud"];

export function StatisticsView({
  data,
  loading,
  error,
  onRetry,
}: StatisticsViewProps) {
  function percent(value: number, total: number): number {
    if (total <= 0) return 0;
    return Math.round((value / total) * 100);
  }

  return (
    <section className="panel-section stats-section" aria-labelledby="stats-heading">
      <div className="section-header">
        <h1 id="stats-heading" className="section-title">
          Statistiques
        </h1>
        <button
          type="button"
          className="btn-secondary"
          disabled={loading}
          onClick={onRetry}
        >
          Actualiser
        </button>
      </div>

      {data && (
        <p className="stats-computed-at">
          <strong>Date du calcul :</strong> {formatDateTime(data.computedAt)}
        </p>
      )}

      <div className="gold-card stats-card">
        {loading && (
          <p className="state-message" role="status">
            Chargement des statistiques…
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

        {!loading && !error && data && (
          <div className="stats-content">
            <div className="stats-total-banner">
              <span className="stats-total-banner__label">
                Total des signalements
              </span>
              <strong className="stats-total-banner__value">{data.total}</strong>
            </div>

            <div className="stats-tables-grid">
              {/* Tableau par statut */}
              <div className="stats-block">
                <h2 className="stats-block__title">Répartition par statut</h2>
                <table className="stats-table">
                  <thead>
                    <tr>
                      <th>Statut</th>
                      <th>Nombre</th>
                      <th>Part</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STATUS_ORDER.map((status) => {
                      const val = data.totalByStatus[status];
                      const pct = percent(val, data.total);
                      return (
                        <tr key={status}>
                          <td>
                            <span className={`status-badge status-badge--${status}`}>
                              {STATUS_LABELS[status]}
                            </span>
                          </td>
                          <td className="stats-table__num">{val}</td>
                          <td>
                            <div className="bar-cell">
                              <div className="bar-track">
                                <div
                                  className={`bar-fill bar-fill--${status}`}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span>{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Tableau par quartier */}
              <div className="stats-block">
                <h2 className="stats-block__title">Répartition par quartier</h2>
                <table className="stats-table">
                  <thead>
                    <tr>
                      <th>Quartier</th>
                      <th>Nombre</th>
                      <th>Part</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DISTRICT_ORDER.map((district) => {
                      const val = data.totalByDistrict[district];
                      const pct = percent(val, data.total);
                      return (
                        <tr key={district}>
                          <td>
                            <strong>{district}</strong>
                          </td>
                          <td className="stats-table__num">{val}</td>
                          <td>
                            <div className="bar-cell">
                              <div className="bar-track">
                                <div
                                  className="bar-fill bar-fill--district"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                              <span>{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
