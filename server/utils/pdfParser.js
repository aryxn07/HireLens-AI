import pdfParse from "pdf-parse";

export async function extractResumeText(fileBuffer) {
  if (!fileBuffer || fileBuffer.length === 0) {
    throw new Error("No file was uploaded");
  }

  const data = await pdfParse(fileBuffer);
  let text = data.text;

  text = text.replace(/\r\n/g, "\n");
  text = text.replace(/\n{3,}/g, "\n\n");
  text = text.trim();

  if (!text) {
    throw new Error("Could not read any text from this PDF (might be a scanned image)");
  }

  return text;
}
