'use client';

import { PHOTO_MAX_BYTES, shrinkSize, type PhotoAnswer } from './photo';

/**
 * Shrink a photo on the phone before it's sent: at most 1024 px on the long
 * side, as JPEG (~100–300 KB instead of several MB). Drawing it again also
 * drops everything hidden in the file (location, camera details): only the
 * pixels are sent.
 */
export async function shrinkPhoto(file: Blob): Promise<Blob> {
  const source = await decode(file);
  const { width, height } = shrinkSize(source.width, source.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Your browser can’t process photos.');
  ctx.drawImage(source.image, 0, 0, width, height);
  source.close();
  const toBlob = (quality: number) => new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', quality));
  let blob = await toBlob(0.82);
  if (blob && blob.size > PHOTO_MAX_BYTES) blob = await toBlob(0.6);
  if (!blob || blob.size > PHOTO_MAX_BYTES) throw new Error('Couldn’t open this photo. Please try another one.');
  return blob;
}

/** The photo, turned the right way up (as the camera saved it). */
async function decode(file: Blob): Promise<{ image: CanvasImageSource; width: number; height: number; close: () => void }> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    return { image: bitmap, width: bitmap.width, height: bitmap.height, close: () => bitmap.close() };
  } catch {
    // Older browsers: an <img> also follows the photo's orientation.
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (!img.naturalWidth || !img.naturalHeight) throw new Error('empty');
      return { image: img, width: img.naturalWidth, height: img.naturalHeight, close: () => URL.revokeObjectURL(url) };
    } catch {
      URL.revokeObjectURL(url);
      throw new Error('Couldn’t open this photo. Please try a JPG or PNG photo.');
    }
  }
}

/**
 * Send the (shrunk) photo to RepUp's server and get the foods in it.
 * Never throws, except when `signal` is aborted (the sheet was closed).
 */
export async function checkFoodPhoto(photo: Blob, signal: AbortSignal): Promise<PhotoAnswer> {
  const body = new FormData();
  body.append('photo', photo, 'food.jpg');
  const ctrl = new AbortController();
  const stop = () => ctrl.abort();
  signal.addEventListener('abort', stop);
  const timer = setTimeout(stop, 75_000);
  try {
    const res = await fetch('/api/food/photo', { method: 'POST', body, signal: ctrl.signal, headers: { Accept: 'application/json' } });
    if (res.status === 401) return { error: 'Please sign in again to use food photos.' };
    const data = res.headers.get('content-type')?.includes('application/json') ? ((await res.json().catch(() => null)) as PhotoAnswer | null) : null;
    if (!data || (!('items' in data) && !('error' in data))) return { error: 'Couldn’t check the photo right now. Please try again.' };
    return data;
  } catch (e) {
    if (signal.aborted) throw e;
    if (typeof navigator !== 'undefined' && !navigator.onLine) return { error: 'You’re offline. Food photos need internet.' };
    return { error: ctrl.signal.aborted ? 'That took too long. Please try again.' : 'Couldn’t reach RepUp. Please try again.' };
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', stop);
  }
}
