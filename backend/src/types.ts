export type Profile = {
  fullName: string;
  age: number;
  state: string;
  district: string;
  occupation: string;
  incomeAnnual: number;
  gender: string;
  category: string;
  familyMembers: number;
};

export type SchemeRecord = {
  id: string;
  name: string;
  level: "Central" | "State";
  state?: string;
  category: string;
  summary: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  applyUrl: string;
  verifiedSources: string[];
};

export type MatchedScheme = {
  index: number;
  scheme: SchemeRecord;
  matchPercent: number;
  reason: string;
};
