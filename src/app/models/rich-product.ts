import { CpuProduct, DriveProduct, GpuProduct } from './pbc-file';

interface RichCpuProduct extends CpuProduct {
  // Normalized
  numCpumark: any;
  numThread: any;
  numTdp: any;

  // Calculated
  idealoValue: any;
  idealoThreadValue: any;
}

interface RichGpuProduct extends GpuProduct {
  // Normalized
  numG3d: any;
  numTdp: any;

  // Calculated
  idealoValue: any;
}

interface RichDriveProduct extends DriveProduct {
  // Normalized
  numDiskmark: any;
  numSize: any;

  // Calculated
  idealoValue: any;
  idealoSizeValue: any;
}

export type RichProduct = RichCpuProduct | RichGpuProduct | RichDriveProduct;
