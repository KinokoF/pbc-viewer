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

export interface BaseProduct {
  // Mine
  objType: ObjType;
  idealoName: string;
  idealoUrl: string;
  idealoPrice: number;

  // PassMark
  id: string;
  name: string;
  samples: string;
  rank: number;
  price: string;
  value: string;
  date: string;
  href: string;
  output: boolean;
}

export interface CpuProduct extends BaseProduct {
  cpumark: string;
  thread: string;
  threadValue: string;
  tdp: string;
  powerPerf: string;
  socket: string;
  cat: string;
  speed: string;
  turbo: string;
  cpuCount: number;
  cores: string;
  logicals: string;
  secondaryCores: string;
  secondaryLogicals: string;
  family?: string;
}

export interface GpuProduct extends BaseProduct {
  g3d: string;
  g2d: string;
  tdp: string;
  powerPerf: string;
  cat: string;
  bus: string;
  memSize: string;
  coreClk: string;
  memClk: string;
}

export interface DriveProduct extends BaseProduct {
  size: string;
  diskmark: string;
  type: 'SSD' | 'HDD';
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
