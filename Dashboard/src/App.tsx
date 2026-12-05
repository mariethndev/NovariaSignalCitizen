import { useState } from "react";
import type {
  FiltresSignalement,
  StatusSignalement,
} from "../domain/signalement";
import {
  useSignalement,
  useSignalementDetails,
  useStatistics,
} from "../hook/useStatisticsAndSignalement";
import { Footer } from "./components/Footer";
import { Header, type DashboardTab } from "./components/Header";
import { HeroBanner } from "./components/HeroBanner";
import { SignalementDetailView } from "./components/SignalementDetailView";
import { SignalementList } from "./components/SignalementList";
import { StatisticsView } from "./components/StatisticsView";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("signalements");
  const [filtres, setFiltres] = useState<FiltresSignalement>({});
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const signalements = useSignalement(filtres);
  const detail = useSignalementDetails(selectedId);
  const stats = useStatistics();

  function handleSelectTab(tab: DashboardTab) {
    setActiveTab(tab);
    if (tab === "signalements") {
      setSelectedId(null);
    }
  }

  async function handleChangeStatus(newStatus: StatusSignalement) {
    const ok = await detail.changeStatus(newStatus);
    if (ok) {
      signalements.refetch();
      stats.refetch();
    }
  }

  return (
    <div className="app-shell">
      <Header activeTab={activeTab} onSelectTab={handleSelectTab} />
      <HeroBanner />

      <main className="app-main">
        {activeTab === "signalements" ? (
          <div
            className={`workspace-grid ${selectedId !== null ? "has-selection" : ""}`}
          >
            <div className="workspace-grid__list">
              <SignalementList
                items={signalements.data}
                count={signalements.count}
                loading={signalements.loading}
                error={signalements.error}
                filtres={filtres}
                selectedId={selectedId}
                onChangeFiltres={setFiltres}
                onSelectSignalement={setSelectedId}
                onRetry={signalements.refetch}
              />
            </div>

            <div className="workspace-grid__detail">
              <SignalementDetailView
                data={detail.data}
                loading={detail.loading}
                error={detail.error}
                updating={detail.updating}
                updateError={detail.updateError}
                onBack={() => setSelectedId(null)}
                onChangeStatus={handleChangeStatus}
                onRetry={detail.refetch}
              />
            </div>
          </div>
        ) : (
          <StatisticsView
            data={stats.data}
            loading={stats.loading}
            error={stats.error}
            onRetry={stats.refetch}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
