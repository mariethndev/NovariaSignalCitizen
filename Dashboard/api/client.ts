// Cibler l'API grâce au .env

const apiURL = import.meta.env.VITE_API_CIBLE ?? "";
const API_TOKEN = import.meta.env.VITE_API_TOKEN ?? "demo-agent";

// Class ErrorAPI

export class ErrorAPI extends Error {
  status: number;
  data: unknown;

  constructor(status: number, message: string, data?: unknown) {
    super(message); // appelle le constructeur de Error (remplit this.message)
    this.name = "ErrorAPI"; // affiche "ErrorAPI" au lieu de "Error" dans la console
    this.status = status;
    this.data = data;
  }
}

// Relaie ?latence=... et ?panne=1 depuis l'URL de la page pour les tests CIT 05
function withSimulationParams(targetUrl: string): string {
  if (typeof window === "undefined") {
    return targetUrl;
  }
  const pageParams = new URLSearchParams(window.location.search);
  const extra = new URLSearchParams();
  const latence = pageParams.get("latence");
  const panne = pageParams.get("panne");
  if (latence) {
    extra.set("latence", latence);
  }
  if (panne) {
    extra.set("panne", panne);
  }
  const extraQuery = extra.toString();
  if (!extraQuery) {
    return targetUrl;
  }
  const separator = targetUrl.includes("?") ? "&" : "?";
  return `${targetUrl}${separator}${extraQuery}`;
}

// Fetch

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = withSimulationParams(`${apiURL}${path}`);
  const headers = new Headers(options.headers);
  if (API_TOKEN && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${API_TOKEN}`);
  }

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(url, { ...options, headers });
  let data: unknown = null;
  const readedResponse = await response.text();
  try {
    if (readedResponse) {
      data = JSON.parse(readedResponse);
    }
  } catch {
    data = readedResponse;
  }
  if (!response.ok) {
    let message = `Erreur HTTP ${response.status}`;
    if (
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof data.error === "string"
    ) {
      message = data.error;
    }
    throw new ErrorAPI(response.status, message, data);
  }
  return data as T;
}
