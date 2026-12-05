import { ObjType } from './pbc-file';

export interface RichBaseProduct {
  // Mine
  objType: ObjType;
  idealoName: string;
  idealoUrl: string;
  idealoPrice: number;

  // PassMark
  id: number;
  name: string;
  samples: number;
  rank: number;
  price: number | null;
  value: number | null;
  date: string;
  href: string;
  output: boolean;
}

export interface RichCpuProduct extends RichBaseProduct {
  cpumark: number;
  thread: number | null;
  threadValue: number | null;
  tdp: number | null;
  powerPerf: number | null;
  socket: string[];
  cat: string[];
  speed: number;
  turbo: number | null;
  cpuCount: number;
  cores: number;
  logicals: number;
  secondaryCores: number;
  secondaryLogicals: number;
  family?: number;

  // Calculated
  idealoValue: number;
  idealoThreadValue: number | null;
}

export interface RichGpuProduct extends RichBaseProduct {
  g3d: number;
  g2d: number;
  tdp: number | null;
  powerPerf: number | null;
  cat: string[];
  bus: string | null;
  memSize: number | null;
  coreClk: number | null;
  memClk: number | null;

  // Calculated
  idealoValue: number;
}

export interface RichDriveProduct extends RichBaseProduct {
  size: number;
  diskmark: number;
  type: 'SSD' | 'HDD';

  // Calculated
  idealoValue: number;
  idealoSizeValue: number;
}

export type RichProduct = RichCpuProduct | RichGpuProduct | RichDriveProduct;
