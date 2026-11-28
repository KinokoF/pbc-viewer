export type ObjType = 'cpu' | 'gpu' | 'ssd' | 'hdd';

export type Region = 'de' | 'fr' | 'at' | 'it' | 'es' | 'uk';

type SortDirection = 'asc' | 'desc';

interface BaseFilter {
  enable?: boolean;
  'sort.by'?: string;
  'sort.direction'?: SortDirection;
  limit?: number;
  'year.min'?: number;
  'year.max'?: number;
}

export interface CpuFilter extends BaseFilter {
  category?: string;
  sockets?: string[];
  'cpumark.min'?: number;
  'cpumark.max'?: number;
}

export interface GpuFilter extends BaseFilter {
  category?: string;
  'vram.min'?: number;
  'vram.max'?: number;
  'g3d.min'?: number;
  'g3d.max'?: number;
}

export interface DriveFilter extends BaseFilter {
  'size.min'?: number;
  'size.max'?: number;
  'diskmark.min'?: number;
  'diskmark.max'?: number;
}

export interface Product {
  idealoName: string;
  asd: string;
  qwe: string;
}

export interface PbcFile {
  version: number;
  type: ObjType;
  region: Region;
  filter: CpuFilter | GpuFilter | DriveFilter;
  priceIncludingShipping: boolean;
  createdAt: string;
  products: Product[];
}
