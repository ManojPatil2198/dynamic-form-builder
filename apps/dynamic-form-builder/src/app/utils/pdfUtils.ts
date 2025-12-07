import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function buildPDF(formLabel: string, submittedData: any) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text(`${formLabel} - Submission`, 14, 20);

  const tableRows = Object.entries(submittedData).map(([key, value]) => [
    key,
    value?.toString() || "",
  ]);

  autoTable(doc, {
    startY: 30,
    head: [["Field", "Value"]],
    body: tableRows,
  });

  return doc.output("blob");
}
