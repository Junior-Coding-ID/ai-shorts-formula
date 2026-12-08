# Best AI Shorts Formula — Lock, Hook, Caption & Retention

[![make.fun](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Junior-Coding-ID/ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Junior-Coding-ID/ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

Entry for the [make.fun bounty](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703): a compact, repeatable formula for AI Shorts — hook template, caption system and retention beats — applied beat by beat to the example Short "I Let My AI Farm a Testnet While I Slept".

## The formula (280 characters, 1 line)

> 0-2:06:00 alarm+wallet+18,"AI ran,1 fail" loop:why;2-13:02/3:30/05 mint/swap/stake 1ln;13-22 Rehook:RPC bug-6;22-30:+12tETH,"Fix RPC?"->0s;Cap:word/word Inter60B y68%,gold=num:proof,red=err:risk;SDXL832x1472/DPM++2M25/CFG5+Piper1x+WhisperV3+CapCut1080p30,cut/2s;Next:3locks,new tx

- **0–2s hook:** 06:00 alarm + wallet +18, "AI ran, 1 fail" — the open loop asks *why*.
- **2–13s beats:** 02:00 / 03:30 / 05:00 mint / swap / stake, one line each.
- **13–22s re-hook:** RPC bug −6.
- **22–30s payoff:** +12tETH, "Fix RPC?" loops back to 0s.
- **Captions:** word-by-word, Inter 60B, y 68%; gold = number:proof, red = error:risk.
- **Tool chain:** SDXL 832×1472 / DPM++ 2M 25 / CFG 5 + Piper 1x + Whisper V3 + CapCut 1080p30, cut every 2s.
- **Series lock:** next Short = 3 locks, new tx.

## Run

```sh
node main.ts   # validates the 1–280 char gate, writes /output/entry.txt
node test-gate.ts  # 13 edge-case checks against the gate
```

`main.ts` reads `entry.txt`, validates it (1–280 chars, single line, ASCII, no leading/trailing whitespace), and writes it byte-for-byte to `/output/entry.txt`.
