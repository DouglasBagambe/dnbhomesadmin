// homes-api.nilebitlabs.com still points at the retired Render service, which
// now answers 503. Until its DNS is moved, requests for it go to the live API.
const RETIRED_HOSTS = new Set(["homes-api.nilebitlabs.com", "dnbhomesbackend-dc6g.onrender.com", "dnbhomesbackend-r8jx.onrender.com"]);
const LIVE_API = "https://homesapi.nilebitlabs.com/api/v1";

/** @param {string} raw */
export function resolveApiBase(raw) {
  const value = (raw || "").replace(/\/+$/, "");
  try {
    if (RETIRED_HOSTS.has(new URL(value).hostname)) return LIVE_API;
  } catch {
    // Not a URL: leave it to the caller's own validation.
  }
  return value;
}
