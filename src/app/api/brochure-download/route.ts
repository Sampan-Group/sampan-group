import fs from "node:fs/promises";
import { BROCHURE_REGISTRY, verifyBrochureToken } from "@/lib/brochure-config";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token") || "";

  const payload = verifyBrochureToken(token);
  if (!payload) {
    return Response.json(
      { error: "Your brochure download link has expired or is invalid. Please submit the form again." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  const brochure = BROCHURE_REGISTRY[payload.brochureId];
  try {
    const fileBuffer = await fs.readFile(brochure.filePath);
    return new Response(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${brochure.filename}"`,
        "Content-Length": String(fileBuffer.byteLength),
        "Cache-Control": "no-store, private",
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  } catch {
    return Response.json(
      { error: "The brochure file could not be found." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }
}
