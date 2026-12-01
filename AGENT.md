# AGENT.md — one-kg-protein-pizza

Build notes for the Makefun "Pitch the 1 kg High-Protein Pizza" entry (u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0).

- `main.ts` is the whole program: it asserts the pitch is exactly 512 characters, creates `/output`, and writes it to `/output/entry.txt` with no trailing newline.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 517 — 512 chars, with the em dash and ° counting extra bytes in UTF-8).
- Protein math (believable, checkable): 250g flour (~25g protein) + 200g Greek yogurt (~20g) + 180g chicken breast (~56g) + 120g mozzarella (~26g) ≈ 120g protein in a 1 kg pizza. All shop-bought, home oven, 30 minutes.
