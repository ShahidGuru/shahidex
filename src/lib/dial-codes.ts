/** Country → international dialling code, used to complete local phone/WhatsApp numbers. */
export const dialCodes: Record<string, string> = {
  "United States": "+1", "United Kingdom": "+44", Canada: "+1", Australia: "+61", Ireland: "+353", "New Zealand": "+64",
  Germany: "+49", France: "+33", Netherlands: "+31", Switzerland: "+41", Sweden: "+46", Denmark: "+45", Norway: "+47",
  "United Arab Emirates": "+971", Singapore: "+65", Pakistan: "+92", India: "+91", "Saudi Arabia": "+966", Qatar: "+974",
  Spain: "+34", Italy: "+39", "South Africa": "+27",
};

/** Prefix a local number with the selected country's dial code (strips the trunk 0). */
export function withDialCode(n: string, country: string) {
  const t = n.trim();
  if (!t || t.startsWith("+") || t.startsWith("00")) return t;
  const dc = dialCodes[country];
  return dc ? `${dc}${t.replace(/^0+/, "")}` : t;
}
