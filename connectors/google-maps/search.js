const { canRequest, registerRequest } = require("../../guards/api-guard");
const SEARCH_URL = "https://places.googleapis.com/v1/places:searchText";
const DETAILS_URL = "https://places.googleapis.com/v1/places";

async function fetchJson(url, opts) {
  const res = await fetch(url, opts);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Google Maps API ${res.status}: ${text.slice(0, 300)}`);
  }
  return res.json();
}

export async function searchPlacesByText({
  apiKey,
  textQuery,
  pageSize = 10,
  regionCode = "JP",
  languageCode = "ja"
}) {
  if (!apiKey) return [];
  const body = {
    textQuery,
    pageSize,
    regionCode,
    languageCode
  };
  const data = await fetchJson(SEARCH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.websiteUri,places.googleMapsUri,places.businessStatus,places.primaryType,places.internationalPhoneNumber"
    },
    body: JSON.stringify(body)
  });
  return data.places || [];
}

export async function getPlaceDetails({
  apiKey,
  placeId,
  languageCode = "ja"
}) {
  if (!apiKey || !placeId) return null;
  const url = `${DETAILS_URL}/${placeId}?languageCode=${languageCode}`;
  return fetchJson(url, {
    headers: {
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "id,displayName,formattedAddress,websiteUri,googleMapsUri,internationalPhoneNumber,businessStatus,primaryType,regularOpeningHours"
    }
  });
}
