import "server-only";
import crypto from "node:crypto";
import path from "node:path";

export interface BrochureEntry {
  id: string;
  projectName: string;
  filename: string;
  filePath: string;
}

export const BROCHURE_REGISTRY: Record<string, BrochureEntry> = {
  "sampan-metro-square": {
    id: "sampan-metro-square",
    projectName: "Sampan Metro Square",
    filename: "Sampan_Metro_Square_Brochure.pdf",
    filePath: path.join(
      process.cwd(),
      "private",
      "brochures",
      "Sampan_Metro_Square_Brochure.pdf"
    ),
  },
  "express-highway-inn": {
    id: "express-highway-inn",
    projectName: "Express Highway Inn",
    filename: "Sampan-Business-District-3-in-1-Brochure.pdf",
    filePath: path.join(
      process.cwd(),
      "public",
      "images",
      "pdf",
      "3 IN 1 Brochure Express outline for Print Outline For Print.pdf"
    ),
  },
  "sampan-trade-emporium": {
    id: "sampan-trade-emporium",
    projectName: "Sampan Trade Emporium",
    filename: "Sampan-Business-District-3-in-1-Brochure.pdf",
    filePath: path.join(
      process.cwd(),
      "public",
      "images",
      "pdf",
      "3 IN 1 Brochure Express outline for Print Outline For Print.pdf"
    ),
  },
  "sampan-condominium": {
    id: "sampan-condominium",
    projectName: "Sampan Condominium",
    filename: "Sampan-Business-District-3-in-1-Brochure.pdf",
    filePath: path.join(
      process.cwd(),
      "public",
      "images",
      "pdf",
      "3 IN 1 Brochure Express outline for Print Outline For Print.pdf"
    ),
  },
};

export type BrochureId = keyof typeof BROCHURE_REGISTRY;

interface TokenPayload {
  brochureId: string;
  leadId: string;
  exp: number;
}

function getSigningSecret(): string {
  return (
    process.env.BROCHURE_TOKEN_SECRET ||
    process.env.SMTP_PASS ||
    "sampan-brochure-signing-key-2026"
  );
}

export function createBrochureToken(brochureId: string, leadId: string): string {
  const payload: TokenPayload = {
    brochureId,
    leadId,
    exp: Date.now() + 30 * 60 * 1000, // 30 minutes
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyBrochureToken(token: string): TokenPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as TokenPayload;
    if (
      !payload ||
      typeof payload.brochureId !== "string" ||
      typeof payload.leadId !== "string" ||
      typeof payload.exp !== "number"
    ) {
      return null;
    }
    if (Date.now() > payload.exp) return null;
    if (!Object.hasOwn(BROCHURE_REGISTRY, payload.brochureId)) return null;
    return payload;
  } catch {
    return null;
  }
}
