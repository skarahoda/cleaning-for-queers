import { z } from "zod";

export const quoteRequestId = z.guid();
export const quoteRequestPhotoName = z.string().regex(/^photo-[1-9]\d*\.(?:jpg|png)$/);

export const quoteRequestPhoto = z.object({
  requestId: quoteRequestId,
  filename: quoteRequestPhotoName,
});
