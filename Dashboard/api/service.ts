import { apiFetch } from "./client";
import {
  adaptSignalement,
  adaptSignalementDetail,
  adaptStatistics,
} from "./adaptateur";
import type {
  ApiListeSignalement,
  ApiSignalementDetail,
  ApiStatistic,
} from "./adaptateur";
import type {
  FiltresSignalement,
  SignalementDetail,
  Signalement,
  Statistics,
  StatusSignalement,
} from "../domain/signalement";

//Create call for React Components

export async function getStatistics(signal?: AbortSignal): Promise<Statistics> {
  const statistics: ApiStatistic = await apiFetch("/api/stats", { signal });
  return adaptStatistics(statistics);
}

export async function getSignalementById(
  id: number,
  signal?: AbortSignal,
): Promise<SignalementDetail> {
  const signalement: ApiSignalementDetail = await apiFetch(
    `/api/signalements/${id}`,
    { signal },
  );
  return adaptSignalementDetail(signalement);
}

export async function getSignalements(
  filtres: FiltresSignalement = {},
  signal?: AbortSignal,
): Promise<{ items: Signalement[]; count: number }> {
  const params = new URLSearchParams();
  if (filtres.district) {
    params.set("district", filtres.district);
  }
  if (filtres.status) {
    params.set("status", filtres.status);
  }
  if (filtres.q) {
    params.set("q", filtres.q);
  }
  const query = params.toString();
  const path = query ? `/api/signalements?${query}` : `/api/signalements`;
  const signalements: ApiListeSignalement = await apiFetch(path, { signal });
  const dataForComponents = signalements.data.map((item) =>
    adaptSignalement(item),
  );
  return {
    items: dataForComponents,
    count: signalements.count,
  };
}

export async function updateSignalementStatus(
  id: number,
  status: StatusSignalement,
  signal?: AbortSignal,
): Promise<SignalementDetail> {
  const updatedSignalement: ApiSignalementDetail = await apiFetch(
    `/api/signalements/${id}`,
    {
      method: "PATCH",
      body: JSON.stringify({ status }),
      signal,
    },
  );
  return adaptSignalementDetail(updatedSignalement);
}
