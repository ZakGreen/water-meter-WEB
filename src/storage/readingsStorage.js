const KEY = "water_meter_readings_v1";

function loadAll() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveAll(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function getReadings() {
  return loadAll().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getReadingById(id) {
  return loadAll().find(x => x.id === id) || null;
}

export function addReading(reading) {
  const items = loadAll();
  items.push(reading);
  saveAll(items);
}

export function updateReading(id, patch) {
  const items = loadAll();
  const idx = items.findIndex(x => x.id === id);
  if (idx === -1) return false;
  items[idx] = { ...items[idx], ...patch };
  saveAll(items);
  return true;
}

export function deleteReading(id) {
  const items = loadAll().filter(x => x.id !== id);
  saveAll(items);
}
