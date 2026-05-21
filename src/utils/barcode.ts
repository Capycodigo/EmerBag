export type BarcodeErrorCode = 'offline' | 'timeout' | 'server' | 'connection';

export class BarcodeLookupError extends Error {
  code: BarcodeErrorCode;
  constructor(code: BarcodeErrorCode) {
    super(code);
    this.code = code;
  }
}

interface LookupResult {
  name: string;
  imageUrl: string | null;
  category: string | null;
}

export async function lookupBarcode(barcode: string): Promise<LookupResult | null> {
  if (!navigator.onLine) throw new BarcodeLookupError('offline');

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}?fields=product_name,brands,image_url,image_front_url,image_front_small_url,categories`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      if (response.status === 404) return null;
      throw new BarcodeLookupError('server');
    }

    const data = await response.json();
    if (data.status !== 1 || !data.product) return null;

    const p = data.product;
    const name = [p.product_name, p.brands].filter(Boolean).join(' - ') || '';
    return {
      name: name || '',
      imageUrl: p.image_front_small_url || p.image_front_url || p.image_url || null,
      category: p.categories || null,
    };
  } catch (error: unknown) {
    if (error instanceof BarcodeLookupError) throw error;
    if (error instanceof Error && error.name === 'AbortError') throw new BarcodeLookupError('timeout');
    if (!navigator.onLine) throw new BarcodeLookupError('offline');
    throw new BarcodeLookupError('connection');
  }
}
