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
  twInventory: 9,
} as const;

export const TW_REPORT_VERSION_TYPES: number[] = [
  REPORT_VERSION_TYPE.twGhgComplete,
  REPORT_VERSION_TYPE.twIsoComplete,
  REPORT_VERSION_TYPE.twInventory,
];

export interface TwReportExt {
  versionNo?: string;
  companyEnName?: string;
  taxId?: string;
  capitalAmount?: string;
  representativeName?: string;
  establishedDate?: string;
  approver?: string;
  reviewer?: string;
  responsibleDept?: string;
  deptManager?: string;
  signatureImg?: string;
  significanceThreshold?: number;
  materialityThreshold?: number;
  indirectScoreThreshold?: number;
  powerFactorYear?: string;
  powerFactorValue?: string;
  biomassCO2?: string;
  ghgProcedureNo?: string;
  auditProcedureNo?: string;
  internalVerifyDate?: string;
  verifyLeader?: string;
  verifyMembers?: string;
  assuranceLevel?: string;
  cat12AssuranceLevel?: string;
  cat36AssuranceLevel?: string;
  externalVerifier?: string;
  verifySchedule?: string;
  controlMeasures?: string;
  reductionMeasures?: string;
  baseYearDesc?: string;
  scope3CalcNote?: string;
  uncertaintySummary?: string;
  powerAllocationNote?: string;
  septicTankNote?: string;
  purchasedGoodsNote?: string;
}

export const DEFAULT_TW_REPORT_EXT: TwReportExt = {
  versionNo: 'Ver 1',
  significanceThreshold: 3,
  materialityThreshold: 5,
  indirectScoreThreshold: 13,
  powerFactorYear: '2024',
  powerFactorValue: '0.474',
  biomassCO2: '0.0000',
  ghgProcedureNo: 'E-QP-02',
  auditProcedureNo: 'E-QP-03',
  assuranceLevel: '有限保證等級',
  cat12AssuranceLevel: '合理保證等級',
  cat36AssuranceLevel: '有限保證等級',
  responsibleDept: '管理部',
};

export const hasTwReportVersion = (versionTypeList?: number[]): boolean =>
  Array.isArray(versionTypeList) &&
  versionTypeList.some(v => TW_REPORT_VERSION_TYPES.includes(Number(v)));

export const hasTwGhgVersion = (versionTypeList?: number[]): boolean =>
  Array.isArray(versionTypeList) &&
  versionTypeList.includes(REPORT_VERSION_TYPE.twGhgComplete);

export const hasTwIsoVersion = (versionTypeList?: number[]): boolean =>
  Array.isArray(versionTypeList) &&
  versionTypeList.includes(REPORT_VERSION_TYPE.twIsoComplete);

export const parseTwReportExt = (
  raw?: TwReportExt | string | null,
): TwReportExt => {
  if (!raw) {
    return { ...DEFAULT_TW_REPORT_EXT };
  }
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw) as TwReportExt;
      return { ...DEFAULT_TW_REPORT_EXT, ...parsed };
    } catch {
      return { ...DEFAULT_TW_REPORT_EXT };
    }
  }
  return { ...DEFAULT_TW_REPORT_EXT, ...raw };
};
