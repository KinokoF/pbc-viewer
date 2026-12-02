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

interface BaseProduct {
  // Mine
  idealoName: string;
  idealoUrl: string;
  idealoPrice: number;

  // PassMark
  name: any;
  price: any;
  value: any;
  date: any;
  rank: any;
  samples: any;
}

export interface CpuProduct extends BaseProduct {
  cpuCount: any;
  cores: any;
  logicals: any;
  secondaryCores: any;
  secondaryLogicals: any;
  cpumark: any;
  thread: any;
  threadValue: any;
  tdp: any;
  powerPerf: any;
  socket: any;
  cat: any;
  speed: any;
  turbo: any;
}

export interface GpuProduct extends BaseProduct {
  g3d: any;
  g2d: any;
  tdp: any;
  powerPerf: any;
  memSize: any;
  cat: any;
  bus: any;
  coreClk: any;
  memClk: any;
}

export interface DriveProduct extends BaseProduct {
  size: any;
  diskmark: any;
  type: any;
}

interface BaseFile {
  version: number;
  region: Region;
  priceIncludingShipping: boolean;
  createdAt: string;
}

interface CpuFile extends BaseFile {
  type: 'cpu';
  filter: CpuFilter;
  products: CpuProduct[];
}

interface GpuFile extends BaseFile {
  type: 'gpu';
  filter: GpuFilter;
  products: GpuProduct[];
}

interface DriveFile extends BaseFile {
  type: 'ssd' | 'hdd';
  filter: DriveFilter;
  products: DriveProduct[];
}

export type PbcFile = CpuFile | GpuFile | DriveFile;
