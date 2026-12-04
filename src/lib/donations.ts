const API_URL = "https://finance-reporting.dxe.io/api/thermometer";

export type DonationQuery = {
  /** Count donations from this day on (YYYY-MM-DD). */
  startDate: string;
  /** Only count one Funraise form; omit (or "") for all forms. */
  formId?: string | number;
};

export type DonationTotals = { amount: number; count: number };

export const thermometerUrl = ({ startDate, formId }: DonationQuery) => {
  const params = new URLSearchParams({ start_date: startDate });
  if (formId !== undefined && formId !== "") {
    params.set("form_id", String(formId));
  }
  return `${API_URL}?${params}`;
};

const isNumeric = (v: unknown): v is string | number =>
  typeof v === "string" || typeof v === "number";

const toNumber = (v: string | number) => {
  const n = typeof v === "number" ? v : parseFloat(v);
  return Number.isFinite(n) ? n : 0;
};

/**
 * The API sends numbers as strings, and `"None"` as the amount when there are
 * no donations yet.
 */
export const parseDonationData = (json: unknown): DonationTotals => {
  if (
    typeof json !== "object" ||
    json === null ||
    !("amt" in json) ||
    !("count" in json) ||
    !isNumeric(json.amt) ||
    !isNumeric(json.count)
  ) {
    throw new Error("Unexpected donation thermometer response");
  }
  return { amount: toNumber(json.amt), count: toNumber(json.count) };
};

export const fetchDonationData = async (
  query: DonationQuery,
  signal?: AbortSignal
): Promise<DonationTotals> => {
  const resp = await fetch(thermometerUrl(query), { signal });
  if (!resp.ok) {
    throw new Error(`Donation thermometer: HTTP ${resp.status}`);
  }
  return parseDonationData(await resp.json());
};
