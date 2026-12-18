// homes-api.nilebitlabs.com still points at the retired Render service, which
// now answers 503. Until its DNS is moved, requests for it go to the live API.
const RETIRED_HOST = "homes-api.nilebitlabs.com";
const LIVE_API = "https://dnbhomesbackend-r8jx.onrender.com/api/v1";

/** @param {string} raw */
export function resolveApiBase(raw) {
  const value = (raw || "").replace(/\/+$/, "");
  try {
    if (new URL(value).hostname === RETIRED_HOST) return LIVE_API;
  } catch {
    // Not a URL: leave it to the caller's own validation.
  }
  return value;
}
