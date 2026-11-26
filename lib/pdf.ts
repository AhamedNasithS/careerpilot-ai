export async function extractResumeText(
  file: File
): Promise<string> {
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("File size must be less than 5 MB.");
  }

  const extension = file.name
    .split(".")
    .pop()
    ?.toLowerCase();

  if (extension === "txt") {
    return file.text();
  }

  if (extension !== "pdf") {
    throw new Error("Only PDF and TXT files are supported.");
  }

  const pdfjs = await import("pdfjs-dist");

  pdfjs.GlobalWorkerOptions.workerSrc =
    "/pdf.worker.min.mjs";

  const buffer = await file.arrayBuffer();

  const pdf = await pdfjs.getDocument({
    data: new Uint8Array(buffer),
  }).promise;

  try {
    const pages: string[] = [];

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const text = content.items
        .map((item) =>
          "str" in item
            ? item.str + (item.hasEOL ? "\n" : " ")
            : ""
        )
        .join("");

      pages.push(text);
    }

    const result = pages.join("\n\n").trim();

    if (!result) {
      throw new Error(
        "No readable text found. Please paste your resume manually."
      );
    }

    return result;
  } finally {
    await pdf.destroy();
  }
}