const regionCodes = (
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ " +
  "CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR " +
  "GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IO IQ IR IS IT JE JM JO JP " +
  "KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS " +
  "MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS " +
  "RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW " +
  "TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW"
).split(" ");

const names = new Intl.DisplayNames(["en"], { type: "region" });

export const abroadCountries = regionCodes
  .map((code) => ({ code, name: names.of(code) ?? code }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

const countryCodes = new Set(regionCodes);
const legacyAliases: Record<string, string> = {
  uae: "AE",
  "u.a.e.": "AE",
  dubai: "AE",
  "abu dhabi": "AE",
  uk: "GB",
  usa: "US",
  "united states of america": "US",
  "south korea": "KR",
  turkey: "TR",
};

export function isAbroadCountryCode(value: string): boolean {
  return countryCodes.has(value);
}

export function resolveAbroadCountry(value: string): string | undefined {
  const key = value.trim().toLowerCase();
  const alias = Object.hasOwn(legacyAliases, key) ? legacyAliases[key] : undefined;
  return abroadCountries.find(({ code, name }) =>
    code === alias || code.toLowerCase() === key || name.toLowerCase() === key
  )?.name;
}

export function normalizeInternationalPhone(value: string): string | null {
  const phone = value.trim().replace(/[\s().-]/g, "").replace(/^00/, "+");
  return /^\+[1-9]\d{6,14}$/.test(phone) ? phone : null;
}

export function isTestEnquiryEmail(email: string): boolean {
  return /@(?:example\.(?:com|net|org)|nifsindia\.(?:com|net)|vyzma\.in)$/i.test(email)
    || /^vyzmaai\.in@gmail\.com$/i.test(email);
}
