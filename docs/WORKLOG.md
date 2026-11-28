# Worklog 2026-11-28 (Reffo PrintFlow)

## Fase yang diselesaikan
- Fase 1: Fondasi UI/akses (UiSettings DB, modal shell, feedback dialog, A1-A3 masking harga & toggle popup).
- Fase 2: Dashboard Admin, A4 cancel/edit request post-ACC, review ACC (Self-ACC, remind WA, ACC manual WA).
- Fase 3: Preflight TIFF gate, export material/tinta CSV, modal riwayat ACC/revisi.
- Fase 4: Kanban operator cetak, filter hari ini/semua, start modal, gagal catatan wajib, kirim finishing.
- Fase 5: QC finishing catatan wajib saat cacat, foto before/after SPK advertising.
- Fase 6: QA regresi, smoke test, edit aman post-ACC (apply-edit) dengan kunci dimensi/harga.

## Perbaikan bug
- AdminDashboardView crash saat data kosong/tidak lengkap: guard `if (!data || !data.summary) return null;` + fallback array.

## WhatsApp Gateway
- QR scan dipindahkan ke halaman Setting WhatsApp Gateway (admin/owner): polling status bridge, tampil QR, tombol segarkan.
- Bridge CORS untuk /qr dan /health.
- Token wajib sama di `.env` dan setting.

## Kirim WA dari Nota
- Endpoint `POST /api/orders/:id/send-whatsapp` (admin/owner): ambil no WA pelanggan, buat pesan, antrean outbox, kirim via bridge.
- Tombol "Kirim WA" di detail nota (OrderSummaryModal).
- Riwayat pengiriman (terkirim/gagal/menunggu) + no tujuan di halaman Integrasi & Pemeliharaan.

## Verifikasi
- `npm run lint` lulus.
- `npm run build` lulus (server.js ~401kb).
- `npm test` 31/31 lulus.
- Smoke test terisolasi: apply-edit, A1 masking, dashboard, bridge QR/CORS.

## Catatan
- Worktree masih kotor (banyak perubahan pre-existing). Belum di-commit.
- Edit pasca-ACC saat ini "edit aman" (deadline/catatan_desain), bukan edit penuh item.
- Bridge tetap proses terpisah (`npm run wa:bridge`).
