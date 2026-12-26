# GRADE-RESULT — Hourly Solana Trading u-anhtan7d123-hourly-solana-trading-bb48c7e2

- Ronde: "Hourly Solana Trading Bot Sprint (Dec 26): Free Entry, Top 10 Paid", pot $2,05, gratis, deadline 28 Des 2026 07:00 WIB, jendela final 28–31 Des 2026.
- Bot: "Hourly Solana Dip Reversion" — ditulis ulang di sesi Codex baru (in-window, dimulai 26 Des 15:11 WIB, setelah ronde buka 15:02 WIB). Entry turun ≥ 4,5%/24 jam + lemah 6 jam (−1,2%); exit bounce +2,2% / stop −4,5% / time-stop 18 bar; stake 9% ekuitas per posisi; mayoritas cash.
- Repo kerja: `~/workspace/makefun/hourly-solana-20261226/` — main.ts, vendor/makefun-bars.ts, LICENSE (MIT), README.md (3 badge live), .makefun/owner.json (wallet 5WV7...).
- Sesi Codex: `/home/hatch/.codex/sessions/2026/12/26/rollout-2026-12-26T08-11-59-01a2b168-0555-7e70-a8ac-ef2ce61aa9c1.jsonl`, model gpt-5.6-terra, ±496.540 token. Grade-local di dalam sandbox Codex gagal EPERM (git init) — preseden yang sama dengan pump-fun; grade dilakukan parent di luar sandbox.
- Execution-risk check sistem: TIDAK muncul di run ini (baik saat build Codex maupun saat grade/commit). Tidak ada persetujuan tambahan yang dipakai; persetujuan user 26 Des 11:17 WIB tetap tercatat sebagai payung build ini.

## Grade-local (kit ronde ini, --driver process, dev window 136 bar, dataset sha256 22c6d785…)

| Metrik | Bot ini | Baseline B&H | Baseline trading terbaik (macd-cci) |
|---|---|---|---|
| Net PnL | **+$204,40 (+2,04%)** | −$869,34 (−8,69%) | −$20,22 (−0,20%) |
| Trades | 28 | 7 | 17 |
| Max drawdown | 0,98% | 10,9% | 2,5% |
| Sharpe / Sortino | 0,10 / 0,24 | — | — |
| Win rate | 92,9% | — | — |
| Fees | $25,61 | — | — |
| Interval 90% | [+$112,43, +$309,12] | — | — |
| Net PnL di 2x fee | +$178,59 | — | — |
| Exposure | 10,2% | — | — |
| Aset | 7 (semua simbol untung) | — | — |

- Determinisme: dua run grade-local menghasilkan action_log_sha256 IDENTIK (31f2d418…).
- File bukti: `grade-local.json` (run 1), `grade-local-2.json` (run determinisme).

## Walk-forward (kit yang sama, window dipotong jadi 2 × 68 bar; cut/manifest/dataset_sha256 dihitung ulang — JCS/RFC 8785 terverifikasi cocok dengan hash asli)

| Paruh | Net PnL | Trades | Max DD | Fees |
|---|---|---|---|---|
| Paruh 1 (bar 1–68) | **+$183,00** | 20 | 0,49% | $18,28 |
| Paruh 2 (bar 69–136) | **+$21,08** | 8 | 0,69% | $7,21 |

- Jumlah kedua paruh $204,07 ≈ full-window $204,40 (selisih kecil karena paruh 2 mulai tanpa histori — wajar).
- File bukti: `wf-h1.json`, `wf-h2.json`. Kit paruh tersimpan di `~/workspace/makefun/wf-kit-h1/` dan `~/workspace/makefun/wf-kit-h2/` (hanya untuk diagnosa; BUKAN kit submit).

## Gate (§10 STUDY.md) — LOLOS 6/6

1. Dev net PnL > +$100 (+1%): **+$204,40 ✓**
2. Interval 90% low > $0: **+$112,43 ✓**
3. Di 2x fee tetap positif: **+$178,59 ✓**
4. ≥ 8 trade: **28 ✓**
5. MaxDD ≤ 10%: **0,98% ✓**
6. Walk-forward kedua paruh positif: **+$183,00 dan +$21,08 ✓**

## Rekomendasi submit

- **GATE LOLOS — bot SIAP di-bundle dan di-submit dari sisi angka.** Tapi sesuai perintah run ini: **JANGAN submit sekarang.** Keputusan submit menunggu hasil final ronde Dec 21/22 (~27 Des) + diputuskan terpisah. Bila desain yang sama menang/dibayar di final, itu bukti final pertama dan submit jadi kuat; bila kalah, turunkan ekspektasi / pertimbangkan STOP.
- Deadline submit: 28 Des 2026 07:00 WIB. Bila hasil final Dec 21/22 belum keluar saat deadline mendekat, putuskan dari gate dev saja (gate sudah lolos).
- Risiko yang tetap ada: jendela final 28–31 Des tak terlihat; bila pasar naik kuat, B&H menang dan tidak ada yang dibayar (preseden kestrel 4381ef71). Paruh 2 walk-forward tipis (+$21,08) — edge di paruh sepi lebih lemah.
- Perkiraan masuk top-10 berbayar ~20–35%; EV ~$0,03–0,10. Biaya $0.

## Status repo

- GitHub: `github.com/zynthlabsio/u-anhtan7d123-hourly-solana-trading-bb48c7e2-entry-codex` (dibuat parent, commit tercantum di bawah).
- Commit: `c89bc198b61a682235961f3a74f06ae3b99bc0b4` (main, public, homepage https://make.fun, topic makefun).
- TIDAK di-submit di run ini (sesuai perintah); bundle/submit menunggu keputusan terpisah setelah hasil final Dec 21/22 (~27 Des).
