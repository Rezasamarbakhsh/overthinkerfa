---
name: overthinkerfa
description: Continue the Persian Instagram animation project @overthinkerfa. Use for selecting ideas, researching hooks, drafting Persian voice scripts, planning ElevenLabs, drawing Minimal Ink Mindset Essays, rendering, checking and archiving reels in this repository.
---

# Overthinkerfa

Locate the checkout by AGENTS.md and Overthinker/profile.json. Use paths relative to that root, even if this skill was installed elsewhere. Read Overthinker/profile.json, Overthinker/style.md and Overthinker/playbook.md. Use README.md for setup and tools. Reply briefly in colloquial Persian.

## Resume

For editorial work, first load skills/overthinkerfa-writer/SKILL.md from the checkout. For ideas or copy alone skip production setup. Apply its research and Persian read-aloud rules before script approval.

1. Run python tools/check.py for production. Read Overthinker/*/episode.json. Match the requested topic and stage, then open the referenced script and assets. Never infer approval from file existence or recency. For a new episode run python tools/reel.py init NNN using the next unused three-digit number (013 onwards) and link its episode.json to an OT ID. Keep drafts versioned. Record stage, chosen filenames and explicit approvals after each handoff.
2. Before pitching read Overthinker/bank.md, curiosity.md and ideas.csv under Overthinker. Filter final, cancelled and duplicate topics. Use the requested bank. For new ideas add an unused OT number and evidence note in bank.md, update count and maintain curiosity.md for that collection. Use the playbook and sources, avoid invented anecdotes in factual pieces. Separate research notes from narration.
3. Pitch a clear hook, answer quickly, add a surprising detail or calculation and a natural Persian punchline. Use a CTA only if it earns its place. Save references, dates, sample and caveats. Show the full script. Stop for text approval.

## Produce in stages

For style requests use STYLES.md and node tools/styles.mjs KEYWORD. Read explainer-video/styles/ID/STYLE.md and demo/index.html. Show the exact ID and demo before a new test. Preview via node tools/styles.mjs --demo ID. After selection adapt the style's drawing, timing and motion in the local episode, including the cover. Preserve the exported seekTo interface, vertical framing, Persian type and mix. Ask for approval on a still and motion sample. Record the override in episode.json. Keep mindset-minimal-ink as the default unless an explicit permanent change is approved.

4. No ElevenLabs calls including estimates until script approval. Confirm the requested scope and available account. Prefer one generation, avoid repeated samples. For a new tone get a sample approved first unless the user explicitly requests the whole take. Use Dávid, model and ID in profile.json. For the recent restrained delivery use voice.direction in the portable profile. Verify current availability, do not silently change voice. Preserve raw audio, costs and settings, patch local mistakes in narration only. Review voice before drawing.
5. Read explainer-video/skills/explainer-video/SKILL.md and the approved style. From actual narration and pauses build a new timeline and shots. Do not copy old timestamps. Adapt the copied scenes.js and plan.json per episode. Create new art and cover for the topic. Each shot must match the spoken idea. Review storyboard, subtitle still and motion sample with the user. No fixed host. No dashboard.
6. Work only inside the new episode. Use README.md for rendering and sound. Review the full reel, separately approve the cover, then prepend six frames and delay all audio and captions 0.2 s. Verify visual transitions, ending, subtitle sync, mix and both exports. Preview privately. Wait for explicit final approval.
7. Preserve originals. Save final release, SHA-256, stage and noMusic in episode.json in the local episode directory. Copy only approved Time MP4 to Overthinker/oytput. Keep episodes and media local. Check hashes, review Git changes and push only authorized reusable kit changes to the private repo. Never upload Backups or credentials. Publication is a separate explicit decision.
