# PD-708 — Health Basics Step Usability Test Plan

> **Parent story:** [PD-706 — Task 8.1 Create Health Basics Step](https://glonextech.atlassian.net/browse/PD-706)
> **Subtask:** [PD-708 — Test Health Basics Step for Usability & Simplicity](https://glonextech.atlassian.net/browse/PD-708)
> **Artefact under test:** `src/components/family-vault/CreateProfileWizard.tsx` — step 3 ("Health").
> **Single source of truth for copy:** `HEALTH_STEP_COPY` constant in the same file.

---

## 1. Purpose

Validate that the Health Basics step meets PD-706's acceptance criteria with evidence, not assertion:

| PD-706 AC | How we'll validate it |
|---|---|
| Health basics section exists | Verified by implementation; confirmed by participants completing the step successfully. |
| Not overwhelming | "Overwhelmed" scale ≤ 2 / 5 for ≥ 4 of 5 participants; no participant abandons mid-step. |
| Future-expandable | Not a user-facing claim — skip from this test; captured in PD-709 docs instead. |

**This test is explicitly not about:** feature requests, visual polish, or validating fields beyond what PD-706 ships.

---

## 2. Participants

**Target:** 5 participants (Nielsen rule-of-thumb — 5 users surface ≥ 80% of usability issues).

**Recruiting mix:**
- 2 × creating a profile for a **child / dependent** (they'll have some health info but not all)
- 1 × creating a profile for **themselves** (most complete mental model)
- 1 × creating a profile for an **elderly parent** (often has partial / inherited info)
- 1 × participant who **does not know** the target person's health info (must skip; proves skippability)

**Must have:** everyday smartphone / desktop user. **Exclude:** people involved in designing or building the feature.

**Compensation:** whatever standard rate the team uses — note it on each consent form.

---

## 3. Setup

### Environment
- Local dev server (`npm run dev`) or a staging build — whichever is freshest.
- Entry point: `/family-vault`, then click "Add profile" to open the wizard.
- Pre-fill steps 1 and 2 for the participant (so we isolate the Health step signal):
  1. Relationship — set to match the scenario
  2. Details — set first name, DOB (any plausible values)
  - The moderator does this live before handing over; the participant starts the session on step 3.

### Moderator kit
- Device for the participant (their own if remote, a laptop otherwise)
- Screen recording (Loom / built-in OS tools) — **only after written consent**
- Timer (phone stopwatch is fine)
- This document + printed tasks
- Feedback form (see section 7)
- Pen and paper (participants often want to sketch)

### Remote vs. in person
Works either way. For remote, use Zoom/Meet with screen share; ask participant to "think aloud".

---

## 4. Moderator script

### Opening (2 minutes)
> "Thanks for helping us out today. We're testing a new screen for adding a family member's basic health info. There are no right or wrong answers — we're testing the screen, not you. If something is confusing, that tells us the screen needs work.
>
> I'll ask you to do a few things. Please think out loud — say whatever's going through your head, even if it feels silly. You can ask me questions, but I might not always answer, because I want to see what you'd do without help.
>
> Everything on this screen is optional. You can skip any field — or the whole screen — if you want. I mean that. Skipping is a valid outcome for every task here.
>
> Is it OK to record the screen and audio?"

### Between tasks
After each task, ask **only these three questions** (don't editorialise):
1. "How did that feel, on a scale of 1 (easy) to 5 (overwhelming)?"
2. "Was there anything that made you pause or wonder what to do?"
3. "Anything else?"

### Closing (2 minutes)
> "Last question: imagine this was your own family. Is there anything about this screen that would stop you from using it — or make you want to come back to it later?"

---

## 5. Tasks

All tasks start on the Health step (step 3 of the wizard).

### Task 1 — Skip the whole step
> "You're in a rush and don't want to fill this in now. Move past this screen."

- **Looking for:** does the participant discover they can press Continue with nothing filled in? Do they feel the microcopy gives them permission?
- **Pass:** they reach step 4 within 20 seconds with no fields filled.
- **Watch for:** hunting for a "Skip" button that doesn't exist — if multiple participants do this, we need to add one.

### Task 2 — Add only a blood type
> "You know [person]'s blood type is O+. Add it and move on."

- **Pass:** they find the blood type dropdown, select O+, reach step 4 within 30 seconds.
- **Watch for:** hesitation on "what else am I supposed to fill in?" — the helper copy should neutralise this.

### Task 3 — Add three allergies, then remove one
> "[Person] is allergic to penicillin, peanuts, and bee stings. Add those. Then imagine you were wrong about the bee stings — remove that one."

- **Pass:** three tags visible, then two after removal, within 60 seconds.
- **Watch for:**
  - Does the participant discover Enter or comma as commit keys?
  - Does the placeholder "Type an allergy and press Enter" read clearly?
  - Is the ✕ button on each chip obvious? Do they try clicking the chip itself (we might need to make the whole chip clickable)?
  - Do they try Backspace? (We support it — but it's a power-user shortcut, not required.)

### Task 4 — Fill provider, skip insurance
> "[Person]'s doctor is Dr. Adebayo at City Medical Centre. You don't know their insurance info. Fill in what you know and move on."

- **Pass:** provider name filled, insurance left blank, reach step 4 within 45 seconds.
- **Watch for:** do they hesitate at the insurance section because they feel they *should* fill it in? That signals the microcopy isn't reassuring enough.

### Task 5 — End-to-end, skippable
> "Pretend you're creating a profile for someone whose health info you genuinely don't know. Skip this step and finish creating the profile."

- **Pass:** they complete steps 3 → 4 → 5 with zero Health fields filled, then tap Create Profile.
- **Watch for:** any moment of "wait, can I really skip this?" hesitation. Count those moments.

---

## 6. Metrics

Record per participant, per task:

| Metric | How captured | Target |
|---|---|---|
| Completion (pass / fail) | Moderator observation | 5 / 5 participants pass Task 5 (skippability is AC-critical) |
| Time to complete | Stopwatch | Under the per-task target above |
| "Overwhelmed" rating | Post-task 1–5 scale | Median ≤ 2; **no task** averages > 3 |
| Hesitation events | Moderator tally-mark when participant stops / asks / re-reads | < 2 per task on average |
| Abandonment | Did they give up mid-task? | 0 |
| Verbatim quotes | Moderator notes | Collect ≥ 3 per participant |

---

## 7. Feedback form (post-session)

Send / hand to each participant immediately after the session. Keep it short.

```
1. Overall, how clear was the screen?           1 ──── 2 ──── 3 ──── 4 ──── 5
                                            (very unclear)          (very clear)

2. Overall, how overwhelming was it?            1 ──── 2 ──── 3 ──── 4 ──── 5
                                            (not at all)            (very much so)

3. Did you feel you could skip anything          Yes / No / Not sure
   you didn't want to fill in?

4. Was there any field whose purpose you          [free text]
   weren't sure about? Which one, and why?

5. If you were doing this for real, would         Yes / No / Maybe
   you finish this step, or come back later?

6. Anything else?                                 [free text]
```

---

## 8. Synthesis

Within 48 hours of the last session, fill in this grid and attach to PD-708 as a comment:

| Task | Pass rate | Median time | Median "overwhelmed" | Top issue | Verbatim quote |
|------|-----------|-------------|----------------------|-----------|----------------|
| 1. Skip whole step | | | | | |
| 2. Blood type only | | | | | |
| 3. Allergies add/remove | | | | | |
| 4. Provider / skip insurance | | | | | |
| 5. End-to-end skip | | | | | |

### Decision rules

- **Ship as-is** if: 5/5 pass Task 5, median overwhelmed ≤ 2 across tasks, no systemic issue named by ≥ 2 participants.
- **Minor iteration** (stay in PD-708) if: median overwhelmed ≤ 2 but one task has a clear copy/UX fix. Apply the fix, re-test that single task with 2 participants.
- **Bounce back to PD-706** if: ≥ 2 participants fail Task 5 (skippability broken) or median overwhelmed > 3 on any task. Log a new subtask under PD-706 with the specific change.

---

## 9. Out of scope (deferred to separate tickets)

- **Automated regression coverage** (Playwright) for the skippable flow and the `TagInput` component — recommend opening a new ticket under PD-706 or a QA epic. Repo currently has no test framework installed; adding one is infrastructure work, not usability work.
- **Tag-chip full-click-to-remove** — implement only if ≥ 2 participants try to click the chip body during Task 3.
- **"Skip" button in the footer** — implement only if ≥ 2 participants hunt for it in Task 1.

---

## 10. Consent template

> I, ____________________, agree to take part in a usability session for the Nexus family vault on __/__/____.
>
> I understand that:
> - My screen and voice may be recorded for the team's internal use.
> - Recordings will be deleted within 30 days of the session.
> - My name will not appear in any published report.
> - I can stop the session at any time without penalty.
>
> Signature: ____________________  Date: __________

---

## Appendix A — Current microcopy under test

Pulled verbatim from `HEALTH_STEP_COPY` in `CreateProfileWizard.tsx`. If the constant changes, update this table before testing.

| Element | Copy |
|---|---|
| Step title | A few health basics |
| Step subtitle | Everything here is optional — add only what you have on hand. You can skip this step entirely and fill it in later. |
| Blood type helper | Not sure? Leave it blank — you can update it any time. |
| Allergies helper | Medications, foods, insect stings, latex… Press Enter or comma after each one. |
| Allergies placeholder | Type an allergy and press Enter |
| Allergies empty hint | None added yet — that's fine. |
| Conditions helper | Things a provider should know about — no need to be exhaustive. |
| Medications helper | Names and doses if you have them handy — a quick note is enough. |
| Provider section | Primary care provider — Their day-to-day doctor or clinic — add what you know, skip what you don't. |
| Insurance section | Insurance / medical aid — Handy when sharing records with providers — you can add this later. |
| Trust footer | Nothing here is required. Skip any field — or this whole step — and come back whenever it suits you. |
