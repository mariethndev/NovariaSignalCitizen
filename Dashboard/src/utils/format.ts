import card1Img from "../../../assets/card1.jpg";
import card2Img from "../../../assets/card2.jpg";
import card3Img from "../../../assets/card3.jpg";
import type {
  CategoriesSignalement,
  StatusSignalement,
} from "../../domain/signalement";

export const STATUS_LABELS: Record<StatusSignalement, string> = {
  submitted: "Nouveau",
  in_progress: "En cours",
  resolved: "Terminé",
  rejected: "Rejeté",
};

export const CATEGORY_LABELS: Record<CategoriesSignalement, string> = {
  eclairage: "Éclairage",
  voirie: "Voirie & Chaussée",
  proprete: "Propreté",
  mobilier: "Mobilier urbain",
};

export const ALLOWED_TRANSITIONS: Record<StatusSignalement, StatusSignalement[]> = {
  submitted: ["in_progress", "rejected"],
  in_progress: ["resolved"],
  resolved: [],
  rejected: [],
};

export const CATEGORY_IMAGES: Record<CategoriesSignalement, string> = {
  voirie: card1Img,
  eclairage: card2Img,
  mobilier: card2Img,
  proprete: card3Img,
};

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
