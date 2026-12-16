export const REPORT_LANGUAGE_TYPE = {
  zhCN: 1,
  enUS: 2,
  zhTW: 3,
} as const;

export const REPORT_VERSION_TYPE = {
  ghgSummary: 1,
  ghgComplete: 2,
  ghgInventory: 3,
  isoSummary: 4,
  isoComplete: 5,
  isoInventory: 6,
  twGhgComplete: 7,
  twIsoComplete: 8,
} as const;

export const TW_REPORT_VERSION_TYPES: number[] = [
  REPORT_VERSION_TYPE.twGhgComplete,
  REPORT_VERSION_TYPE.twIsoComplete,
];

export const hasTwReportVersion = (versionTypeList?: number[]): boolean =>
  Array.isArray(versionTypeList) &&
  versionTypeList.some(v => TW_REPORT_VERSION_TYPES.includes(Number(v)));
