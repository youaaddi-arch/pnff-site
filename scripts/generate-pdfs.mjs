/**
 * Génère un PDF « Programme de formation » par formation, incluant la fiche
 * d'information Qualiopi (informations obligatoires). Les PDF sont écrits dans
 * public/programmes/ et servis en téléchargement depuis les pages formation.
 *
 * Usage : npm run generate:pdf
 */
import PDFDocument from "pdfkit";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const outDir = path.join(root, "public", "programmes");
fs.mkdirSync(outDir, { recursive: true });

// Source unique de vérité : on importe directement le module TS des données.
// Node 22 retire les annotations de type à la volée (type stripping).
const dataModule = await import(pathToFileURL(path.join(root, "src", "data", "formations.ts")).href);
const { formations, CONTACT } = dataModule;

const RED = "#D81E2C";
const INK = "#1A1614";
const MUTED = "#6B645E";

function generate(formation) {
  const doc = new PDFDocument({ size: "A4", margin: 54, bufferPages: true });
  const file = path.join(outDir, path.basename(formation.programmePdf));
  doc.pipe(fs.createWriteStream(file));

  const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const left = doc.page.margins.left;

  const heading = (text) => {
    doc.moveDown(0.8);
    doc.fillColor(RED).font("Helvetica-Bold").fontSize(13).text(text.toUpperCase());
    doc.moveTo(left, doc.y + 2).lineTo(left + pageWidth, doc.y + 2).strokeColor(RED).lineWidth(1).stroke();
    doc.moveDown(0.5);
    doc.fillColor(INK).font("Helvetica").fontSize(10.5);
  };

  const para = (text) => {
    doc.fillColor(INK).font("Helvetica").fontSize(10.5).text(text, { align: "justify" });
    doc.moveDown(0.3);
  };

  const bullets = (items) => {
    doc.fillColor(INK).font("Helvetica").fontSize(10.5);
    items.forEach((it) => doc.text(`•  ${it}`, { indent: 6 }).moveDown(0.1));
    doc.moveDown(0.2);
  };

  const kv = (label, value) => {
    doc.font("Helvetica-Bold").fontSize(10.5).fillColor(INK).text(`${label} : `, { continued: true });
    doc.font("Helvetica").fillColor(MUTED).text(value);
    doc.moveDown(0.15);
  };

  // En-tête
  doc.rect(left, doc.y, pageWidth, 64).fill(RED);
  doc.fillColor("#fff").font("Helvetica-Bold").fontSize(18).text("Paris Nord Food Formation", left + 16, doc.y - 50);
  doc.font("Helvetica").fontSize(10).text("Centre de formation en alternance · Certifié Qualiopi", left + 16);
  doc.moveDown(1.5);
  doc.fillColor(INK);

  doc.font("Helvetica-Bold").fontSize(20).fillColor(INK).text(formation.intitule);
  doc.font("Helvetica").fontSize(11).fillColor(MUTED).text(
    `${formation.rncp} · ${formation.niveau} · Certificateur : ${formation.certificateur}`,
  );
  doc.moveDown(0.2);

  heading("Présentation");
  para(formation.description);

  heading("Objectifs de la formation");
  bullets(formation.objectifs);

  heading("Programme — Blocs de compétences (CCP)");
  formation.blocs.forEach((b) => {
    doc.font("Helvetica-Bold").fontSize(11).fillColor(INK).text(`${b.code} — ${b.titre}`);
    doc.moveDown(0.1);
    bullets(b.competences);
  });

  heading("Public visé");
  bullets(formation.publicVise);

  heading("Prérequis");
  bullets(formation.prerequis);

  heading("Durée et rythme");
  para(formation.duree);
  para(formation.rythme);

  heading("Modalités et délais d'accès");
  para(formation.modalitesAcces);
  para(formation.delaiAcces);

  heading("Tarif et financement");
  para(formation.tarif);
  para(formation.financement);

  heading("Méthodes mobilisées");
  bullets(formation.methodes);

  heading("Modalités d'évaluation et de certification");
  bullets(formation.evaluation);

  heading("Débouchés métiers");
  bullets(formation.debouches);

  heading("Suites de parcours possibles");
  bullets(formation.suiteParcours);

  heading("Accessibilité aux personnes en situation de handicap");
  para(formation.accessibilite);
  kv("Référent handicap", `${CONTACT.referentHandicap.nom} — ${CONTACT.referentHandicap.email}`);

  heading("Indicateurs de résultats");
  formation.resultats.forEach((r) => kv(r.label, r.valeur));

  heading("Contact");
  kv("Établissement", CONTACT.nomCFA);
  kv("Adresse", CONTACT.adresse);
  kv("E-mail", CONTACT.emailCandidature);
  kv("Téléphone", CONTACT.telephone);

  // Pieds de page
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const bottom = doc.page.height - 40;
    doc.font("Helvetica").fontSize(8).fillColor(MUTED).text(
      `${formation.intitule} — Programme de formation · Document à jour à l'édition · Page ${i + 1}/${range.count}`,
      left,
      bottom,
      { width: pageWidth, align: "center" },
    );
  }

  doc.end();
  console.log("✓ Généré :", path.basename(file));
}

for (const f of formations) generate(f);
