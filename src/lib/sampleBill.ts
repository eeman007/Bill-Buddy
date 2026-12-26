export function generateSampleBillDataUrl(): {
  dataUrl: string;
  base64: string;
  mimeType: string;
} {
  const width = 900;
  const height = 1140;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Canvas context unavailable");
  }

  // Soft warm paper background
  ctx.fillStyle = "#FBFAF5";
  ctx.fillRect(0, 0, width, height);

  // Subtle border around bill
  ctx.strokeStyle = "#1E3A5F";
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  // Top Header Band
  ctx.fillStyle = "#1E3A5F";
  ctx.fillRect(30, 30, width - 60, 108);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 30px sans-serif";
  ctx.fillText("LESCO", 56, 78);

  ctx.font = "600 18px sans-serif";
  ctx.fillText("LAHORE ELECTRIC SUPPLY COMPANY", 56, 108);

  ctx.textAlign = "right";
  ctx.font = "bold 18px sans-serif";
  ctx.fillText("ELECTRICITY CONSUMER BILL", width - 56, 76);
  ctx.font = "15px sans-serif";
  ctx.fillStyle = "#DCE7F5";
  ctx.fillText("Domestic Tariff · Single Phase (A-1a)", width - 56, 106);
  ctx.textAlign = "left";

  // Helper for bordered info boxes
  const drawBox = (
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    value: string,
    opts?: { accent?: string; valueColor?: string; valueSize?: number },
  ) => {
    ctx.fillStyle = opts?.accent ?? "#FFFFFF";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#C7D2E0";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, w, h);

    ctx.fillStyle = "#4A5A6E";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(label.toUpperCase(), x + 12, y + 22);

    ctx.fillStyle = opts?.valueColor ?? "#111827";
    ctx.font = `bold ${opts?.valueSize ?? 19}px sans-serif`;
    ctx.fillText(value, x + 12, y + h - 16);
  };

  // Row 1: Consumer Info
  drawBox(48, 162, 260, 68, "Billing Month", "DECEMBER 2026");
  drawBox(320, 162, 250, 68, "Reading Date", "28 DEC 2026");
  drawBox(582, 162, 270, 68, "Due Date", "12 JAN 2027", {
    accent: "#FEF3C7",
    valueColor: "#92400E",
    valueSize: 22,
  });

  // Row 2: Account info
  drawBox(48, 242, 405, 70, "Consumer Name & Address", "Muhammad Tariq · Model Town, Lahore", {
    valueSize: 16,
  });
  drawBox(465, 242, 210, 70, "Reference No.", "09 11245 0834120 U", {
    valueSize: 16,
  });
  drawBox(687, 242, 165, 70, "Connection", "Residential", {
    valueSize: 17,
  });

  // Row 3: Meter Reading table
  const my = 338;
  ctx.fillStyle = "#EEF2F7";
  ctx.fillRect(48, my, 804, 34);
  ctx.strokeStyle = "#C7D2E0";
  ctx.strokeRect(48, my, 804, 34);
  ctx.strokeRect(48, my + 34, 804, 48);

  const mCols = [
    { label: "METER NO.", value: "LC-482190", x: 64 },
    { label: "PREVIOUS READING", value: "14,218", x: 240 },
    { label: "PRESENT READING", value: "14,560", x: 430 },
    { label: "MULTIPLIER", value: "1", x: 620 },
    { label: "UNITS CONSUMED (kWh)", value: "342", x: 710 },
  ];

  mCols.forEach((col) => {
    ctx.fillStyle = "#4A5A6E";
    ctx.font = "bold 11px sans-serif";
    ctx.fillText(col.label, col.x, my + 21);
    ctx.fillStyle = col.label.includes("UNITS") ? "#0F766E" : "#111827";
    ctx.font = col.label.includes("UNITS") ? "bold 24px sans-serif" : "bold 18px sans-serif";
    ctx.fillText(col.value, col.x, my + 66);
  });

  // Charges Breakdown Table
  const ty = 446;
  ctx.fillStyle = "#1E3A5F";
  ctx.fillRect(48, ty, 804, 38);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 14px sans-serif";
  ctx.fillText("DESCRIPTION OF CHARGES", 66, ty + 24);
  ctx.textAlign = "right";
  ctx.fillText("AMOUNT (PKR)", 830, ty + 24);
  ctx.textAlign = "left";

  const rows = [
    { label: "Cost of Electricity (Energy Charges · 342 Units)", amount: "11,628", sub: "Slab 301–400 units non-protected tariff" },
    { label: "Financing Cost (FC) Surcharge", amount: "1,105", sub: "Rs. 3.23 per unit" },
    { label: "Fuel Price Adjustment (FPA · Oct 2026)", amount: "1,420", sub: "Passed through monthly fuel rate difference" },
    { label: "Electricity Duty (ED)", amount: "245", sub: "Provincial electricity duty" },
    { label: "General Sales Tax (GST @ 18%)", amount: "2,592", sub: "Federal sales tax on electricity charges" },
    { label: "PTV License Fee", amount: "35", sub: "Monthly television fee" },
    { label: "Arrears / Previous Balance", amount: "0", sub: "Previous bill paid on time" },
  ];

  rows.forEach((row, i) => {
    const ry = ty + 38 + i * 54;
    ctx.fillStyle = i % 2 === 0 ? "#FFFFFF" : "#F6F8FB";
    ctx.fillRect(48, ry, 804, 54);
    ctx.strokeStyle = "#DCE3EC";
    ctx.lineWidth = 1;
    ctx.strokeRect(48, ry, 804, 54);

    ctx.fillStyle = "#111827";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText(row.label, 66, ry + 24);
    ctx.fillStyle = "#6B7280";
    ctx.font = "12px sans-serif";
    ctx.fillText(row.sub, 66, ry + 43);

    ctx.textAlign = "right";
    ctx.fillStyle = "#111827";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText(row.amount, 830, ry + 33);
    ctx.textAlign = "left";
  });

  // Total boxes
  const totY = ty + 38 + rows.length * 54 + 26;
  ctx.fillStyle = "#ECFDF5";
  ctx.fillRect(48, totY, 392, 96);
  ctx.strokeStyle = "#0F766E";
  ctx.lineWidth = 2;
  ctx.strokeRect(48, totY, 392, 96);

  ctx.fillStyle = "#0F766E";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("PAYABLE WITHIN DUE DATE (12 JAN 2027)", 66, totY + 28);
  ctx.fillStyle = "#0F766E";
  ctx.font = "bold 36px sans-serif";
  ctx.fillText("Rs. 17,025", 66, totY + 74);

  ctx.fillStyle = "#FFF7ED";
  ctx.fillRect(460, totY, 392, 96);
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 2;
  ctx.strokeRect(460, totY, 392, 96);

  ctx.fillStyle = "#B45309";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("PAYABLE AFTER DUE DATE", 478, totY + 28);
  ctx.fillStyle = "#92400E";
  ctx.font = "bold 32px sans-serif";
  ctx.fillText("Rs. 18,387", 478, totY + 74);

  // Sample watermark strip at bottom
  ctx.fillStyle = "#F1F5F9";
  ctx.fillRect(48, 1020, 804, 60);
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 1020, 804, 60);
  ctx.fillStyle = "#475569";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    "SAMPLE BILL FOR DEMONSTRATION ONLY · NOT AN ACTUAL UTILITY INVOICE",
    width / 2,
    1055,
  );
  ctx.textAlign = "left";

  const mimeType = "image/jpeg";
  const dataUrl = canvas.toDataURL(mimeType, 0.92);
  const base64 = dataUrl.split(",")[1] ?? "";
  return { dataUrl, base64, mimeType };
}
