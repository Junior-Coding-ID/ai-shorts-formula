# Best AI Shorts Formula — Lock Hook, Caption & Retention

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![rank](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Junior-Coding-ID/ai-shorts-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)
[![reward](https://make.fun/badge/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703/Junior-Coding-ID/ai-shorts-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703)

A formula for making AI Shorts that another creator could rerun the next day —
applied beat by beat to "I Let My AI Farm a Testnet While I Slept", a 30-second
faceless Short.

## The formula

> 0-2 Hook:06:00 alarm+wallet+18,"AI ran,1 fail"(loop);2-13:02/3:30/05 mint/swap/stake 1-line;13-21 Re-hook:RPC bug -6;21-30s:+12tETH,"Fix RPC?";Cap:word-by-word Inter60B y=68%,gold=num/red=fail(cue);SDXL832x1472/DPM++2M25/CFG5+Piper1x+WhisperV3+CapCut1080p30;Next:3 locks,new log

278 characters, one line. It locks the hook (exact 0–2s opening frame, first line,
and open loop), the caption system (word-by-word, Inter 60B at y=68%, gold for
numbers and red for fails — with the cue that explains why), the retention beat
map (02:00 / 03:30 / 05:00 one line each, a re-hook at 13–21s, and a final beat
that pays off the loop), and the exact tool chain (SDXL, DPM++ 2M, CFG 5, Piper,
Whisper V3, CapCut 1080p30) — ending with how the three locks carry into the
next Short in the series.

## Files

- `entry.txt` — the entry, exactly 278 characters, one line, no trailing newline.
- `main.ts` — reads `entry.txt` (resolved from its own location), validates it is
  1–280 characters, and writes it to `/output/entry.txt` (or `./output/entry.txt`
  if `/output` is unavailable), then reads it back and checks it is byte-identical.

## Run

```sh
node main.ts
```

No dependencies, no arguments. Node.js only.
