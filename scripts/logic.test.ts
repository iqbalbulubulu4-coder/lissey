/**
 * Məntiq testləri: WhatsApp mesajı, URL kodlama, tarix formatı.
 * İcra: npx --yes tsx scripts/logic.test.ts
 */
import assert from "node:assert/strict";
import {
  buildRegistrationMessage,
  buildWhatsAppUrl,
  WHATSAPP_NUMBER,
} from "../src/lib/whatsapp";
import { formatDateAz, formatDateShort, splitDateParts } from "../src/lib/format";

// --- WhatsApp ---
const msg = buildRegistrationMessage({
  studentName: "Aygün Məmmədova",
  parentPhone: "+994 50 123 45 67",
  grade: "8",
  examTitle: "Aylıq sınaq imtahanı",
  examDate: "19 dekabr 2026",
});

assert.match(msg, /Salam! Mübariz Liseyinin aylıq sınaq imtahanına qeydiyyat\./);
assert.match(msg, /Şagirdin adı və soyadı: Aygün Məmmədova/);
assert.match(msg, /Valideynin əlaqə nömrəsi: \+994 50 123 45 67/);
assert.match(msg, /Şagirdin sinfi: 8/);
assert.match(msg, /İmtahan: Aylıq sınaq imtahanı \(19 dekabr 2026\)/);

const url = buildWhatsAppUrl(msg);
assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
assert.equal(WHATSAPP_NUMBER, "994772202021");
const encoded = url.split("?text=")[1];
assert.equal(decodeURIComponent(encoded), msg);
// Mətn URL-də düzgün kodlanıb (boşluq, Azərbaycan hərfləri, xətlər)
assert.ok(!/\s/.test(encoded));
assert.ok(encoded.includes("%0A")); // sətir keçidləri

// Tarixsiz imtahan
const msg2 = buildRegistrationMessage({
  studentName: "Test Şagird",
  parentPhone: "0501234567",
  grade: "7",
  examTitle: "Aylıq sınaq imtahanı",
  examDate: null,
});
assert.match(msg2, /İmtahan: Aylıq sınaq imtahanı$/m);

// --- Tarix formatı ---
assert.equal(formatDateAz("2026-12-19"), "19 dekabr 2026");
assert.equal(formatDateAz("2026-01-05"), "5 yanvar 2026");
assert.equal(formatDateAz(null), null);
assert.equal(formatDateShort("2026-12-19"), "19.12.2026");
assert.deepEqual(splitDateParts("2026-12-19"), {
  day: "19",
  month: "DEKABR",
  year: "2026",
});

console.log("✓ Bütün məntiq testləri keçdi");
