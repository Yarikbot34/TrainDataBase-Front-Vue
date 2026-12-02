import { apiFetch } from "./httpClient";

const STATION_LIST_URL = "/api/v1/file/stationList";
const IMPORT_STATIONS_URL = "/api/v1/file/importStations";

export async function downloadStationsFile() {
  const response = await apiFetch(STATION_LIST_URL, {
    headers: { Accept: "application/octet-stream" }
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  return await response.blob();
}

export async function importStationsFile(file) {
  const formData = new FormData();
  formData.append("file", file, file.name);

  const response = await apiFetch(IMPORT_STATIONS_URL, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }
}

async function readError(response) {
  const text = await response.text();
  if (!text.trim()) return `Ошибка сервера (${response.status})`;

  try {
    const body = JSON.parse(text);
    return body.message || body.detail || body.title || text;
  } catch {
    return text;
  }
}
