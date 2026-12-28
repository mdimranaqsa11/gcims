import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import { buildVerifyUrl } from "./certificate";

const ASSETS = path.join(process.cwd(), "src/assets/certificate");
const WIDTH = 595.28; // A4 portrait, in points
const HEIGHT = 841.89;
const CENTER = WIDTH / 2;
const TEXT_WIDTH = 455;
const LEFT = CENTER - TEXT_WIDTH / 2;

const BLACK = rgb(0.1, 0.1, 0.1);
const COPPER = rgb(0.76, 0.43, 0.3);

// The PDF's built-in fonts cover Latin text only. Returns the first character
// they cannot draw, so it can be reported before a certificate is issued.
const WIN_ANSI_EXTRAS = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
export function findUnprintable(text) {
  return [...text].find(
    (char) => !/[\x20-\x7e\xa0-\xff]/.test(char) && !WIN_ANSI_EXTRAS.includes(char),
  );
}

function wrap(text, font, size, maxWidth) {
  const lines = [];
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      lines[lines.length - 1] = candidate;
    } else {
      lines.push(word);
    }
  }
  return lines;
}

// Largest size at which the text fits the given number of lines
function fit(text, font, size, maxLines, maxWidth = TEXT_WIDTH) {
  for (; ; size -= 0.5) {
    const lines = wrap(text, font, size, maxWidth);
    const fits =
      lines.length <= maxLines &&
      lines.every((line) => font.widthOfTextAtSize(line, size) <= maxWidth);
    if (fits || size <= 6) return { lines, size };
  }
}

// Signature scans are optional: a missing file leaves the line blank to sign
async function loadSignature(pdf, name) {
  try {
    return await pdf.embedPng(await readFile(path.join(ASSETS, name)));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

function completionLine({ courseStartDate, courseEndDate }) {
  const start = new Date(courseStartDate);
  const days = (new Date(courseEndDate) - start) / 86400000;
  const months = Math.max(1, Math.round(days / 30.44));
  const month = start.toLocaleDateString("en-US", {
    month: "short",
    timeZone: "UTC",
  });
  return `The ${month}-${start.getUTCFullYear()} batch has completed ${months} ${months === 1 ? "month" : "months"}.`;
}

export async function renderCertificatePdf(certificate) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`GCIMS Certificate ${certificate.registrationNo}`);
  const page = pdf.addPage([WIDTH, HEIGHT]);

  const [background, chairman, director, regular, bold, courier] =
    await Promise.all([
      readFile(path.join(ASSETS, "background.jpg")).then((file) =>
        pdf.embedJpg(file),
      ),
      loadSignature(pdf, "signature-chairman.png"),
      loadSignature(pdf, "signature-director.png"),
      pdf.embedFont(StandardFonts.Helvetica),
      pdf.embedFont(StandardFonts.HelveticaBold),
      pdf.embedFont(StandardFonts.CourierBold),
    ]);

  page.drawImage(background, { x: 0, y: 0, width: WIDTH, height: HEIGHT });

  // y is measured from the top of the page
  const centered = (text, y, font, size, color = BLACK, x = CENTER) =>
    page.drawText(text, {
      x: x - font.widthOfTextAtSize(text, size) / 2,
      y: HEIGHT - y,
      font,
      size,
      color,
    });
  const line = (x1, x2, y) =>
    page.drawLine({
      start: { x: x1, y: HEIGHT - y },
      end: { x: x2, y: HEIGHT - y },
      thickness: 1,
      color: BLACK,
    });

  const honorary = /honorary|honoris causa/i.test(certificate.courseName);

  centered("GLOBAL COUNCIL OF INTEGRATIVE", 208, courier, 23);
  centered("MEDICAL SCIENCES", 233, courier, 23);
  centered(
    "Awarded by the internationally recognized Global Council of Integrative Medical",
    254,
    bold,
    9,
  );
  centered("Sciences (G.C.I.M.S.) Canada and South Africa.", 266, bold, 9);

  centered(
    honorary ? "CERTIFICATE OF HONOUR" : "CERTIFICATE OF COMPLETION",
    312,
    bold,
    23,
    COPPER,
  );
  centered(
    "With the approval of the Executive Council and the recommendation of",
    337,
    regular,
    13,
  );
  centered("the Academic Council, this certificate is issued", 355, regular, 13);

  const name = fit(certificate.studentName.toUpperCase(), bold, 23, 1, 430);
  centered(name.lines.join(" "), 397, bold, name.size);
  line(CENTER - 175, CENTER + 175, 407);

  centered(
    honorary
      ? "For being honored with the prestigious"
      : completionLine(certificate),
    428,
    regular,
    13,
  );

  const course = fit(certificate.courseName, bold, 22, 2, 400);
  course.lines.forEach((text, i) =>
    centered(text, 464 + i * 28, bold, course.size, COPPER),
  );

  if (certificate.courseDescription) {
    const text = fit(certificate.courseDescription, regular, 13, 7);
    text.lines.forEach((content, i) =>
      page.drawText(content, {
        x: LEFT,
        y: HEIGHT - (530 + i * text.size * 1.5),
        font: regular,
        size: text.size,
        color: BLACK,
      }),
    );
  }

  // Drawn as vector squares so it stays sharp at any print size. The white
  // panel behind it provides the quiet zone scanners need.
  const { modules } = QRCode.create(buildVerifyUrl(certificate.certificateId), {
    errorCorrectionLevel: "M",
  });
  const qrSize = 80;
  const cell = qrSize / modules.size;
  const qrTop = 676;
  page.drawRectangle({
    x: CENTER - qrSize / 2 - 4 * cell,
    y: HEIGHT - qrTop - qrSize - 4 * cell,
    width: qrSize + 8 * cell,
    height: qrSize + 8 * cell,
    color: rgb(1, 1, 1),
  });
  let squares = "";
  for (let row = 0; row < modules.size; row++) {
    for (let col = 0; col < modules.size; col++) {
      if (modules.get(row, col)) squares += `M${col} ${row}h1v1h-1z`;
    }
  }
  page.drawSvgPath(squares, {
    x: CENTER - qrSize / 2,
    y: HEIGHT - qrTop,
    scale: cell,
    color: rgb(0, 0, 0),
  });
  const registration = fit(certificate.registrationNo, regular, 9, 1, 120);
  centered(registration.lines.join(" "), 774, regular, registration.size);

  const signature = (x, image, label) => {
    if (image) {
      const { width, height } = image.scaleToFit(130, 44);
      page.drawImage(image, {
        x: x - width / 2,
        y: HEIGHT - 742,
        width,
        height,
      });
    }
    line(x - 75, x + 75, 744);
    centered(label, 760, bold, 10, COPPER, x);
  };
  signature(LEFT + 75, chairman, "CHAIRMAN OF G.C.I.M.S");
  signature(LEFT + TEXT_WIDTH - 75, director, "DIRECTOR OF G.C.I.M.S");

  return pdf.save();
}
