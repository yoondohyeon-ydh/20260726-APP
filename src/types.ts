export type ProductCategory = 'apparel' | 'drinkware' | 'accessories' | 'stationery';

export type PrintTechnique = 'dtg' | 'screenprint' | 'embroidery' | 'sublimation' | 'engraving' | 'foil';

export interface LogoItem {
  id: string;
  name: string;
  url: string; // Base64 or Data URI
  width: number;
  height: number;
  aspectRatio: number;
  isSample?: boolean;
  invertedUrl?: string; // Optional auto-white/black inverted version
}

export interface PrintArea {
  id: string;
  name: string;
  // Bounds relative to 100x100 product canvas percentage
  x: number; // Center X %
  y: number; // Center Y %
  width: number; // Max Width %
  height: number; // Max Height %
  physicalWidthInches: number; // Real print width in inches
  physicalHeightInches: number; // Real print height in inches
}

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  isDark?: boolean;
}

export interface ProductSpec {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  colors: ProductColor[];
  printAreas: PrintArea[];
  defaultPrintAreaId: string;
  recommendedTechniques: {
    id: PrintTechnique;
    name: string;
    description: string;
  }[];
  basePrice: number;
  svgTemplateType: 'tshirt' | 'hoodie' | 'mug' | 'tote' | 'cap' | 'bottle' | 'phonecase' | 'pin' | 'poster';
  aiPromptPrefix: string;
}

export interface PlacementConfig {
  productId: string;
  colorId: string;
  printAreaId: string;
  x: number; // offset % from area center (-50 to 50)
  y: number; // offset % from area center (-50 to 50)
  scale: number; // 0.2 to 2.5
  rotation: number; // -180 to 180 degrees
  opacity: number; // 0.1 to 1.0
  blendMode: 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken';
  technique: PrintTechnique;
  textureEffect: 'none' | 'fabric' | 'embroidery' | 'gloss' | 'metallic';
  invertLogoColors?: boolean;
}

export interface AiMockupResult {
  id: string;
  productId: string;
  productName: string;
  colorName: string;
  imageUrl: string;
  promptUsed: string;
  timestamp: number;
  technique: PrintTechnique;
  isGenerating?: boolean;
  error?: string;
}

export interface ExportSettings {
  dpi: 150 | 300 | 600;
  format: 'png' | 'svg' | 'pdf_spec';
  transparentBg: boolean;
  includeBleed: boolean;
  bleedMm: number;
  includeCropMarks: boolean;
  colorProfile: 'sRGB' | 'CMYK_Simulated';
}

export interface LogoAnalysis {
  dominantColors: { hex: string; percentage: number; name: string }[];
  isTransparent: boolean;
  estimatedResolutionScore: 'High (Vector/Crisp)' | 'Medium' | 'Low';
  recommendedTechniques: PrintTechnique[];
  smartTips: string[];
}
