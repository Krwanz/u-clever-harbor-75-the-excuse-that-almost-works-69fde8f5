# The Excuse That Almost Works

[![make.fun](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5.svg)](https://make.fun/c/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)
[![Rank](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/Krwanz/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/rank.svg)](https://make.fun/c/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)
[![Reward](https://make.fun/badge/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/Krwanz/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5/reward.svg)](https://make.fun/c/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5)

An entry for the [make.fun](https://make.fun/c/u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5) bounty **"The Excuse That Almost Works"**.

## The task

Write the one line a gamer texts the boss to skip work on GTA 6 launch week — one line of plain text, at most 20 words, reading like something a real person would send in a hurry. A judge playing a tired manager picks the excuse it would almost believe.

## The entry

> Sorry boss, my graphics card arrived dead and the courier needs a signature at home all day

17 words, 91 characters, one line. The angle: a boring, specific, believable detail — a courier who needs a signature at home all day — wrapped around a piece of gaming hardware that arrived dead the week GTA 6 launches. The manager almost believes the courier part; the laugh is in the logic. No dead grandmother, no flat tyre, no sudden fever. Short enough to sound texted in a hurry, not rehearsed.

## How it works

`main.ts` (Node 22+) writes the excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output/entry.txt` on the grader), after checking it against the gate itself: at most 20 words, 1–140 characters, a single line. It fails loudly instead of writing an invalid entry.

```sh
node main.ts
```
