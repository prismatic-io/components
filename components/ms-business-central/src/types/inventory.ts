export interface ShipmentMethod {
  id: string;
  code: string;
  displayName: string;
  lastModifiedDateTime: string;
}

export interface Item {
  id: string;
  number: string;
  displayName: string;
  displayName2: string;
  type: string;
  itemCategoryId: string;
  itemCategoryCode: string;
  blocked: boolean;
  gtin: string;
  inventory: number;
  unitPrice: number;
  priceIncludesTax: boolean;
  unitCost: number;
  taxGroupId: string;
  taxGroupCode: string;
  baseUnitOfMeasureId: string;
  baseUnitOfMeasureCode: string;
  generalProductPostingGroupId: string;
  generalProductPostingGroupCode: string;
  inventoryPostingGroupId: string;
  inventoryPostingGroupCode: string;
  lastModifiedDateTime: string;
}

export interface ItemLedgerEntry {
  id: string;
  entryNumber: number;
  itemNumber: string;
  postingDate: string;
  entryType: string;
  sourceNumber: string;
  sourceType: string;
  documentNumber: string;
  documentType: string;
  description: string;
  quantity: number;
  salesAmountActual: number;
  costAmountActual: number;
  lastModifiedDateTime: string;
}
