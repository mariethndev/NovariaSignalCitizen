import type {
  SignalementDetail,
  StatusSignalement,
} from "../../domain/signalement";
import {
  ALLOWED_TRANSITIONS,
  CATEGORY_IMAGES,
  CATEGORY_LABELS,
  STATUS_LABELS,
  formatDateTime,
} from "../utils/format";

interface SignalementDetailViewProps {
  data: SignalementDetail | null;
  loading: boolean;
  error: string | null;
  updating: boolean;
  updateError: string | null;
  onBack: () => void;
  onChangeStatus: (newStatus: StatusSignalement) => Promise<void>;
  onRetry: () => void;
}

export function SignalementDetailView({
  data,
  loading,
  error,
  updating,
  updateError,
  onBack,
  onChangeStatus,
  onRetry,
}: SignalementDetailViewProps) {
  if (!loading && !error && !data) {
    return (
      <section className="panel-section detail-placeholder" aria-label="Détail du signalement">
        <div className="gold-card detail-card detail-card--empty">
          <p className="state-message">
            Sélectionne un signalement dans la liste pour afficher sa fiche détaillée et modifier son statut.
          </p>
        </div>
      </section>
    );
  }

  const nextStatuses = data ? ALLOWED_TRANSITIONS[data.status] : [];

  return (
    <section className="panel-section detail-section" aria-labelledby="detail-heading">
      <div className="detail-topbar">
        <button type="button" className="btn-back" onClick={onBack}>
          ← Retour à la liste
        </button>
        <h2 id="detail-heading" className="section-title">
          Signalement {data ? data.reference : ""}
        </h2>
      </div>

      {loading && (
        <div className="gold-card detail-card">
          <p className="state-message" role="status">
            Chargement de la fiche…
          </p>
        </div>
      )}

      {!loading && error && (
        <div className="gold-card detail-card">
          <div className="state-error" role="alert">
            <p>{error}</p>
            <button type="button" className="btn-secondary" onClick={onRetry}>
              Réessayer
            </button>
          </div>
        </div>
      )}

      {!loading && !error && data && (
        <>
          {/* Capsule titre fidèle à la maquette */}
          <div className="gold-pill-box">
            <span className="gold-pill-box__label">Titre du signalement :</span>{" "}
            <strong className="gold-pill-box__value">{data.title}</strong>
          </div>

          {/* Carte principale de détail */}
          <div className="gold-card detail-card">
            <dl className="detail-meta">
              <div className="detail-meta__row">
                <dt>Lieu du signalement :</dt>
                <dd>
                  Quartier {data.district} · {CATEGORY_LABELS[data.category]}
                </dd>
              </div>
              <div className="detail-meta__row">
                <dt>Date du signalement :</dt>
                <dd>{formatDateTime(data.createdAt)}</dd>
              </div>
              <div className="detail-meta__row">
                <dt>Statut :</dt>
                <dd>
                  <span className={`status-badge status-badge--${data.status}`}>
                    {STATUS_LABELS[data.status]}
                  </span>
                </dd>
              </div>
            </dl>

            <div className="detail-description">
              <h3>Description</h3>
              <p>{data.description}</p>
            </div>

            {/* Actions de transition de statut (PATCH) */}
            <div className="detail-actions">
              <h3>Action agent</h3>
              {nextStatuses.length > 0 ? (
                <div className="detail-actions__buttons">
                  {nextStatuses.map((status) => (
                    <button
                      key={status}
                      type="button"
                      className={`btn-transition btn-transition--${status}`}
                      disabled={updating}
                      onClick={() => onChangeStatus(status)}
                    >
                      {updating
                        ? "Mise à jour…"
                        : `Passer en « ${STATUS_LABELS[status]} »`}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="detail-actions__closed">
                  Ce signalement est clôturé ({STATUS_LABELS[data.status]}).
                </p>
              )}

              {updateError && (
                <p className="update-error" role="alert">
                  {updateError}
                </p>
              )}
            </div>

            {/* Photo d'illustration issue des assets racine */}
            <figure className="detail-photo">
              <img
                src={CATEGORY_IMAGES[data.category]}
                alt={`Illustration pour ${CATEGORY_LABELS[data.category]}`}
                loading="lazy"
              />
              <figcaption>
                Catégorie : {CATEGORY_LABELS[data.category]}
              </figcaption>
            </figure>

            {/* Historique des statuts */}
            <div className="detail-history">
              <h3>Historique</h3>
              <ul>
                {data.history.map((entry, idx) => (
                  <li key={`${entry.status}-${entry.at}-${idx}`}>
                    <span className={`status-badge status-badge--${entry.status}`}>
                      {STATUS_LABELS[entry.status]}
                    </span>
                    <span className="detail-history__date">
                      {formatDateTime(entry.at)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
