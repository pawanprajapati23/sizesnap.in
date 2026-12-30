/**
 * Sets or injects standard JFIF APP0 DPI metadata (ITU-T T.871) into a JPEG Blob
 * so print labs and visa/passport portals read exact 300 DPI resolution properties.
 */
export async function setJpegDpi(blob: Blob, dpi: number = 300): Promise<Blob> {
  if (!blob || blob.type !== 'image/jpeg') return blob;

  try {
    const buffer = await blob.arrayBuffer();
    const bytes = new Uint8Array(buffer);

    // Must begin with JPEG SOI (0xFF 0xD8)
    if (bytes.length < 20 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
      return blob;
    }

    const hi = (dpi >> 8) & 0xff;
    const lo = dpi & 0xff;

    // Check if an APP0 JFIF segment already exists at offset 2
    if (
      bytes[2] === 0xff &&
      bytes[3] === 0xe0 &&
      bytes[6] === 0x4a && // J
      bytes[7] === 0x46 && // F
      bytes[8] === 0x49 && // I
      bytes[9] === 0x46 && // F
      bytes[10] === 0x00
    ) {
      const updated = new Uint8Array(bytes);
      updated[13] = 0x01; // units = pixels per inch (DPI)
      updated[14] = hi;
      updated[15] = lo;
      updated[16] = hi;
      updated[17] = lo;
      return new Blob([updated], { type: 'image/jpeg' });
    }

    // Insert clean 18-byte JFIF APP0 header right after SOI
    const jfifSegment = new Uint8Array([
      0xff, 0xe0, // APP0 marker
      0x00, 0x10, // Length = 16 bytes
      0x4a, 0x46, 0x49, 0x46, 0x00, // "JFIF\0"
      0x01, 0x01, // Version 1.01
      0x01, // Units: dots per inch
      hi, lo, // Xdensity
      hi, lo, // Ydensity
      0x00, 0x00, // No thumbnail
    ]);

    const merged = new Uint8Array(bytes.length + jfifSegment.length);
    merged.set(bytes.subarray(0, 2), 0);
    merged.set(jfifSegment, 2);
    merged.set(bytes.subarray(2), 2 + jfifSegment.length);

    return new Blob([merged], { type: 'image/jpeg' });
  } catch {
    return blob;
  }
}
