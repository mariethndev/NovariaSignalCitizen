/*Create all types for "signalements" */

export type StatusSignalement = "submitted"| "in_progress"| "resolved"| "rejected";

export type CategoriesSignalement = "eclairage"| "voirie"|"proprete"| "mobilier";

export type Quartier = "Centre" | "Nord" | "Sud";

export interface Signalement{
  id:number,
  reference:string,
  title:string,
  category : CategoriesSignalement,
  district : Quartier,
  status :StatusSignalement,
  createdAt : string,
  updatedAt:string
}

export interface HistoryStatus{
    status : StatusSignalement,
    at : string // Can be Date or String for make it easier 
}

export interface SignalementDetail extends Signalement{
  description :string,
  history :HistoryStatus[]
}

export interface FiltresSignalement{
    district?: Quartier,
    status?: StatusSignalement,
    q?:string
}

export interface Statistics {
    total :number,
    totalByDistrict : Record<Quartier, number>,
    totalByStatus : Record<StatusSignalement, number>,
    computedAt : string,
}