/*
 * Pozele porumbelului (porumbelul, ochiul, aripa): micșorarea în telefon, înainte să plece spre server. Poza se
 * desenează din nou pe un canvas (cel mult 1600 px pe latura lungă, JPEG), deci pleacă fără metadate: fără locul GPS
 * al porumbarului, fără telefon, fără dată. Orientarea din telefon e respectată (poza nu iese culcată).
 */

export type PhotoKind = 'bird' | 'eye' | 'wing';
export const PHOTO_KINDS: PhotoKind[] = ['bird', 'eye', 'wing'];

export interface PigeonPhoto {
  kind: PhotoKind;
  version: string;
  width: number;
  height: number;
}

/** Latura lungă a pozei trimise: destul pentru ecran și pentru foaia A4, mic pentru server (~200–400 KB). */
export const MAX_SIDE = 1600;
/** Peste atât (după micșorare) se mai încearcă o dată, mai comprimat. */
const TARGET_BYTES = 1_400_000;

/** Adresa pozei din cont (cu versiunea, ca browserul s-o țină minte până se schimbă). */
export const photoUrl = (pigeonId: number, p: Pick<PigeonPhoto, 'kind' | 'version'>) => `/api/pigeons/${pigeonId}/photos/${p.kind}?v=${p.version}`;

/** Mărimea la care se desenează: latura lungă cel mult `max`, niciodată mărită. */
export function fitSize(width: number, height: number, max = MAX_SIDE) {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

function toBlob(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
}

function base64Of(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).replace(/^data:[^,]*,/, ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/**
 * Poza aleasă → JPEG micșorat, ca base64 (fără prefixul „data:”). Aruncă dacă browserul nu o poate deschide
 * (de ex. HEIC pe calculator): atunci omul alege alta.
 */
export async function shrinkPhoto(file: Blob): Promise<{ data: string; width: number; height: number }> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  try {
    const { width, height } = fitSize(bitmap.width, bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    // Pozele cu părți transparente (PNG) pe alb, nu pe negru.
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, width, height);
    let blob = await toBlob(canvas, 0.86);
    if (blob && blob.size > TARGET_BYTES) blob = await toBlob(canvas, 0.72);
    if (!blob) throw new Error('canvas');
    return { data: await base64Of(blob), width, height };
  } finally {
    bitmap.close();
  }
}
