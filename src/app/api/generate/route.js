// @ts-nocheck
import fs from "node:fs/promises";
import path from "node:path";

import Docxtemplater from "docxtemplater";
import PizZip from "pizzip";

import { buildDocxPayload, documentSchema } from "@/lib/document-fields";

export const runtime = "nodejs";

const TEMPLATE_PATH = path.join(process.cwd(), "public", "templates", "calibration-template.docx");

function buildDownloadName(values) {
  const serial = String(values.serial_num || "document").replace(/[^\w\-]+/g, "_");
  const date = String(values.date || new Date().toISOString().slice(0, 10));
  return `calibration-${serial}-${date}.docx`;
}

export async function POST(request) {
  let parsedPayload;

  try {
    parsedPayload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = documentSchema.safeParse(parsedPayload);
  if (!parsed.success) {
    return Response.json(
      {
        error: "Validation failed",
        issues: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }

  let templateBuffer;
  try {
    templateBuffer = await fs.readFile(TEMPLATE_PATH);
  } catch {
    return Response.json(
      {
        error: "Template file not found. Place the Word template at public/templates/calibration-template.docx",
      },
      { status: 500 }
    );
  }

  try {
    const zip = new PizZip(templateBuffer);
    const doc = new Docxtemplater(zip, {
      delimiters: {
        start: "[",
        end: "]",
      },
      paragraphLoop: true,
      linebreaks: true,
      nullGetter: () => "",
    });

    doc.setData(buildDocxPayload(parsed.data));
    doc.render();

    const fileBuffer = doc.getZip().generate({
      type: "nodebuffer",
      compression: "DEFLATE",
    });

    const filename = buildDownloadName(parsed.data);

    return new Response(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Content-Length": String(fileBuffer.length),
      },
    });
  } catch (error) {
    console.error("Document generation failed:", error);
    return Response.json(
      {
        error: "Failed to generate document",
      },
      { status: 500 }
    );
  }
}
