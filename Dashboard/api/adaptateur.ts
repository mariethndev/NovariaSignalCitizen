import type {
  StatusSignalement,
  CategoriesSignalement,
  Quartier,
  Signalement,
  HistoryStatus,
  SignalementDetail,
  Statistics,
} from "../domain/signalement";

/*Create type for API repsonse and use for adapt to "signalement" type*/
export interface ApiSignalement {
  id: number;
  reference: string;
  title: string;
  category: CategoriesSignalement;
  district: Quartier;
  status: StatusSignalement;
  created_at: string;
  updated_at: string;
}

export interface ApiSignalementDetail extends ApiSignalement {
  description: string;
  history: HistoryStatus[];
}

export interface ApiListeSignalement {
  data: ApiSignalement[];
  count: number;
}

export interface ApiStatistic {
  total: number;
  by_status: Partial<Record<StatusSignalement, number>>;
  by_district: Partial<Record<Quartier, number>>;
  computed_at: string;
}

// Adapt API response to JS expected

export function adaptSignalement(brut: ApiSignalement): Signalement {
  const newObject: Signalement = {
    id: brut.id,
    reference: brut.reference,
    title: brut.title,
    category: brut.category,
    district: brut.district,
    status: brut.status,
    createdAt: brut.created_at,
    updatedAt: brut.updated_at,
  };
  return newObject;
}

export function adaptSignalementDetail(
  brut: ApiSignalementDetail,
): SignalementDetail {
  const signalement = adaptSignalement({ ...brut });
  const newObject: SignalementDetail = {
    id: signalement.id,
    reference: signalement.reference,
    title: signalement.title,
    category: signalement.category,
    district: signalement.district,
    status: signalement.status,
    description: brut.description,
    history: brut.history,
    createdAt: signalement.createdAt,
    updatedAt: signalement.updatedAt,
  };
  return newObject;
}

export function adaptStatistics(brut: ApiStatistic): Statistics {
  const newStatistics: Statistics = {
    total: brut.total,
    totalByDistrict: {
      Centre: brut.by_district.Centre ?? 0,
      Nord: brut.by_district.Nord ?? 0,
      Sud: brut.by_district.Sud ?? 0,
    },
    totalByStatus: {
      submitted: brut.by_status.submitted ?? 0,
      in_progress: brut.by_status.in_progress ?? 0,
      resolved: brut.by_status.resolved ?? 0,
      rejected: brut.by_status.rejected ?? 0,
    },
    computedAt: brut.computed_at,
  };

  return newStatistics;
}
