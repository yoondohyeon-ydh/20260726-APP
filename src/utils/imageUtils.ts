import { LogoAnalysis, PrintTechnique } from '../types';

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

/**
 * Removes white or solid background from an image on the client-side
 */
export async function removeSolidBackground(
  dataUrl: string,
  targetColor: 'white' | 'black' = 'white',
  tolerance: number = 30
): Promise<string> {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;

  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;

  const targetR = targetColor === 'white' ? 255 : 0;
  const targetG = targetColor === 'white' ? 255 : 0;
  const targetB = targetColor === 'white' ? 255 : 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const dist = Math.sqrt(
      (r - targetR) ** 2 + (g - targetG) ** 2 + (b - targetB) ** 2
    );

    if (dist <= tolerance) {
      data[i + 3] = 0; // Set alpha to 0 (transparent)
    } else if (dist <= tolerance + 25) {
      // Soft edge antialiasing
      const alphaFactor = (dist - tolerance) / 25;
      data[i + 3] = Math.round(data[i + 3] * alphaFactor);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Inverts black/dark elements in a logo to white/light for dark garments
 */
export async function invertLogoColors(dataUrl: string): Promise<string> {
  const img = await loadImage(dataUrl);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;

  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    if (alpha > 10) {
      data[i] = 255 - data[i];     // R
      data[i + 1] = 255 - data[i + 1]; // G
      data[i + 2] = 255 - data[i + 2]; // B
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Analyzes logo image resolution and dominant colors
 */
export async function analyzeLogo(dataUrl: string): Promise<LogoAnalysis> {
  try {
    const img = await loadImage(dataUrl);
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;

    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 200 / Math.max(width, height));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext('2d');

    let isTransparent = false;
    const colorMap: { [key: string]: number } = {};
    let totalSamples = 0;

    if (ctx) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      for (let i = 0; i < data.length; i += 16) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (a < 50) {
          isTransparent = true;
          continue;
        }

        // Quantize RGB
        const qR = Math.round(r / 32) * 32;
        const qG = Math.round(g / 32) * 32;
        const qB = Math.round(b / 32) * 32;
        const hex = `#${((1 << 24) + (qR << 16) + (qG << 8) + qB).toString(16).slice(1).toUpperCase()}`;

        colorMap[hex] = (colorMap[hex] || 0) + 1;
        totalSamples++;
      }
    }

    const sortedColors = Object.entries(colorMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([hex, count]) => ({
        hex,
        percentage: Math.round((count / (totalSamples || 1)) * 100),
        name: hex,
      }));

    let resolutionScore: LogoAnalysis['estimatedResolutionScore'] = 'Medium';
    if (width >= 2000 && height >= 2000) {
      resolutionScore = 'High (Vector/Crisp)';
    } else if (width < 600 || height < 600) {
      resolutionScore = 'Low';
    }

    const recommendedTechniques: PrintTechnique[] = ['dtg', 'screenprint'];
    if (sortedColors.length <= 3) {
      recommendedTechniques.push('embroidery');
    }

    const smartTips: string[] = [];
    if (!isTransparent) {
      smartTips.push('Logo appears to have a solid background. Use the BG Remover tool to make it transparent.');
    }
    if (resolutionScore === 'Low') {
      smartTips.push('Logo resolution is below 600px. High-res vector or 300 DPI PNG is recommended for large prints.');
    } else {
      smartTips.push('Great image resolution for DTG and Screen Printing!');
    }

    return {
      dominantColors: sortedColors.length > 0 ? sortedColors : [{ hex: '#000000', percentage: 100, name: '#000000' }],
      isTransparent,
      estimatedResolutionScore: resolutionScore,
      recommendedTechniques,
      smartTips,
    };
  } catch (err) {
    return {
      dominantColors: [{ hex: '#000000', percentage: 100, name: '#000000' }],
      isTransparent: true,
      estimatedResolutionScore: 'Medium',
      recommendedTechniques: ['dtg', 'screenprint'],
      smartTips: ['Ready for mockup placement!'],
    };
  }
}

/**
 * Creates high resolution print file with crop marks and bleed margins
 */
export async function exportHighResPrintFile(
  logoUrl: string,
  targetDpi: number = 300,
  physicalWidthInches: number = 10,
  physicalHeightInches: number = 10,
  includeBleed: boolean = true,
  bleedMm: number = 3,
  transparentBg: boolean = true
): Promise<string> {
  const mmToInches = 0.0393701;
  const bleedInches = includeBleed ? bleedMm * mmToInches : 0;

  const totalWidthInches = physicalWidthInches + bleedInches * 2;
  const totalHeightInches = physicalHeightInches + bleedInches * 2;

  const canvasWidth = Math.round(totalWidthInches * targetDpi);
  const canvasHeight = Math.round(totalHeightInches * targetDpi);

  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');

  // Background
  if (!transparentBg) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  } else {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  }

  const logoImg = await loadImage(logoUrl);

  // Draw logo centered in print area
  const bleedPx = Math.round(bleedInches * targetDpi);
  const printAreaWidthPx = canvasWidth - bleedPx * 2;
  const printAreaHeightPx = canvasHeight - bleedPx * 2;

  const logoAspect = (logoImg.naturalWidth || logoImg.width) / (logoImg.naturalHeight || logoImg.height);
  let drawW = printAreaWidthPx;
  let drawH = printAreaWidthPx / logoAspect;

  if (drawH > printAreaHeightPx) {
    drawH = printAreaHeightPx;
    drawW = printAreaHeightPx * logoAspect;
  }

  const drawX = bleedPx + (printAreaWidthPx - drawW) / 2;
  const drawY = bleedPx + (printAreaHeightPx - drawH) / 2;

  ctx.drawImage(logoImg, drawX, drawY, drawW, drawH);

  // Draw bleed / trim box guides if bleed enabled
  if (includeBleed) {
    ctx.strokeStyle = '#EF4444'; // Red trim line
    ctx.lineWidth = Math.max(2, Math.round(targetDpi / 100));
    ctx.setLineDash([10, 10]);
    ctx.strokeRect(bleedPx, bleedPx, printAreaWidthPx, printAreaHeightPx);
  }

  return canvas.toDataURL('image/png');
}
