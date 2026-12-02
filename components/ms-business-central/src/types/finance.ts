export interface Account {
  id: string;
  number: string;
  displayName: string;
  category: string;
  subCategory: string;
  blocked: boolean;
  accountType: string;
  directPosting: boolean;
  netChange: number;
  consolidationTranslationMethod: string;
  consolidationDebitAccount: string;
  consolidationCreditAccount: string;
  excludeFromConsolidation: boolean;
  lastModifiedDateTime: string;
}

export interface GeneralLedgerEntry {
  id: string;
  entryNumber: number;
  postingDate: string;
  documentNumber: string;
  documentType: string;
  accountId: string;
  accountNumber: string;
  description: string;
  debitAmount: number;
  creditAmount: number;
  additionalCurrencyDebitAmount: number;
  additionalCurrencyCreditAmount: number;
  lastModifiedDateTime: string;
}
