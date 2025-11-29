// Pingeá HEALTH_URL con timeout y exit codes claros
const HEALTH_URL = process.env.HEALTH_URL;
if (!HEALTH_URL) {
  console.error("HEALTH_URL env var is required");
  process.exit(1);
}

const timeoutMs = Number(process.env.TIMEOUT_MS || 8000);

const ctrl = new AbortController();
const id = setTimeout(() => ctrl.abort(), timeoutMs);

try {
  const res = await fetch(HEALTH_URL, { signal: ctrl.signal, headers: { "User-Agent": "brandcaps-keepalive" } });
  clearTimeout(id);
  if (!res.ok) {
    console.error(`Non-200 from health: ${res.status}`);
    process.exit(2);
  }
  // opcional: leer JSON
  // const json = await res.json();
  console.log(`OK ${res.status} -> ${HEALTH_URL}`);
  process.exit(0);
} catch (err) {
  clearTimeout(id);
  console.error(`Ping error: ${err?.message || err}`);
  process.exit(3);
}