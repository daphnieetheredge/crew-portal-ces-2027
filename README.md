# Crew Portal — official build (deployable static site)
Files: index.html + data.js (1,029 PM Workbook rows exported Dec 21; refresh before live).
Deploy free: Daphnie deploys this folder/zip on her existing Vercel — no build step, no cost. Send Richard the public link for the QR code.

## Linked workbook (Richard approved 2026-12-24: "Ok let's link it")
- Real workbook: CES 2027 - Expo (ID in CONFIG in index.html). Mapping verified read-only 2026-12-24:
  PM Workbook A-W (Actual Name/Time in/Time out/Break/Total Hours = P-T);
  Booth Info header row 16, BU Progress, BV Crew Lead, BW Timestamp, BX Priority, date columns BY-CT (12/23-1/13). Aiper row present.
- Drive: finalized ticket PDFs save ONLY to the "worktickets" folder beside the workbook (folder ID in CONFIG). No other Drive files touched.
- Approved one-pager PDF is the final ticket look. No phone numbers in the site (privacy) — in-site messages only. Client signs once; PM signs in manager portal before finalization; PM can edit before signing.

- Messaging: crew card has BOTH "Message my lead" and "Message management" (direct). Direct crew→management messages land in the management home inbox + notifications labeled with crew name, position, booth, date; management replies in-site and crew sees the reply on their card thread. Crew→lead messages remain visible to management too.

## Write-back safeguards (Richard approved)
- Writes ONLY when PM signs/finalizes a ticket. Drafts, submitted, and awaiting-PM-signature tickets write NOTHING to the workbook.
- Booth Info date-column: finalized notes ADD BELOW any existing manual notes, never replace them, with a clickable "Work ticket PDF" rich-text link in the same cell.
- Text wrap ON for Booth Info date columns (apply formatting at first real ticket write; not pre-applied to the real workbook).
- Unlinking stops all writes instantly; workbook structure is never changed.

## Still needs wiring before live multi-phone use
Current site storage is per-device (localStorage). Live CES use needs a free shared backend/write-back service
(e.g. Supabase/Firebase free tier + a small serverless endpoint holding Google credentials) so that:
1) attendance/cage/messages/tickets sync across phones, and
2) PM finalize triggers the Sheets write-back + Drive PDF save described above.
Write-back itself was tested end-to-end via connector on the test sheet
"CES 2027 - Crew Portal Writeback TEST" (1R1wEFm36R3lV5vW9AHmvkmxnQEaoNCxcygL3Rkeejng) — no test data was written to the real workbook.

## Add early booth (manual, management)
Management (PIN) → "➕ Add early booth (manual)": search/pick any whole-show booth, pick an early date before its scheduled start, and the site mirrors that booth's first scheduled day crew mix as editable position rows. Adjust counts/positions, assign names from roster suggestions or leave unfilled, set call window (lead view only; crew see no times). Save puts the booth on that day's Daily list marked EARLY, on crew cards, and lead view/ticket/cage work for that booth-day; Whole Show notes the early date. Duplicate guard blocks saving if the booth already has rows that date. Workbook feed on Richard's confirm: append new PM Workbook rows for booth+early date marked EARLY in Notes with Proposed Names filled, original scheduled days untouched (backend pipe pending wiring, same as other writes).
