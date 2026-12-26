export const MeterType = {
  COLD: "cold",
  HOT: "hot",
};

export function createEmptyReading() {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    accountNumber: "",
    address: "",
    meterType: MeterType.COLD,
    month: "2026-01",
    value: "",
    comment: "",
    status: "draft",
  };
}
