---
name: interview
description: Find the highest-leverage gaps in your Clarity self-model ranked by Clarity Index goals and risks, ask at most 5 targeted questions one at a time, and record each answer as a proposed belief for your review.
---

# Clarity Interview (`/cl:interview`)

Interview the signed-in person to fill the highest-leverage gaps in their Clarity API self-model. Questions are ranked by the goals that matter most under the Clarity Index (`doneFirstTime`, `correctionsPerTask`, `twinAgreement`, `timeToFirstEdit`, `costPerTask`) and what will de-risk those goals.

## Prerequisites

- Connected to Clarity with a personal sign-in (never a service-account or agent-bound key; self-model interviews are strictly `person_only`).
- Hosted MCP tools available: `harness_get_interview_gaps` and `harness_record_interview_answers` (CLI equivalents: `clarity interview gaps` and `clarity interview answer`).

## Workflow

### 1. Read ranked self-model gaps

1. Call `harness_get_interview_gaps` with `limit: 5` (optionally pass `profile_id` to scope Clarity Index corrections to a specific profile, or `weakest_measure` if known from local Clarity Index telemetry).
2. Inspect `questions`, `profile_id`, `clarity_index_measured`, `remaining_gap_count`, and `skipped_count`.
3. If `questions` is empty, tell the person their current interview gaps are covered and stop.
4. If the tool returns `409 self_model_not_linked`, `403 person_only`, `404 profile_not_found`, or `502 clarity_api_unavailable`, report the exact reason and stop — never fabricate questions or invent beliefs.

### 2. Ask at most 5 questions, naming the goal and risk

1. Ask **at most 5 questions per run**, strictly following the ranked order returned by `harness_get_interview_gaps`.
2. Ask **one question at a time** in chat.
3. For every question, explicitly name:
   - the **goal** (`goal`),
   - the **risk** (`risk`), and
   - the **Clarity Index measure** (`clarity_index_measure`) it targets.
4. Let the person answer, skip a question, or end the interview early at any point. Never answer on their behalf or infer unstated commitments.

### 3. Record answers as proposed beliefs only

1. Submit only the questions the person actually answered (1 to 5 items) via `harness_record_interview_answers`:
   - Pass `question_id`, `prompt`, `answer` (up to 7,000 chars), `goal`, `risk`, and `observation_context_id` for each answered item.
   - Include a stable `session_id` for the run so retries stay idempotent. Answers spanning multiple observation contexts are grouped and submitted per distinct `observation_context_id`.
2. Confirm the response carries `approval_state: "proposed"`, `proposal_status: "pending_approval"`, and per-context `submissions`.
3. Report the submitted count and tell the person to review and approve or edit their proposed beliefs in **My Self**.
4. **Never approve or activate beliefs automatically.** Nothing becomes active in the self-model until the person explicitly reviews and approves it.

### 4. Subsequent runs skip answered and filled gaps

- Running `/cl:interview` a second time calls `harness_get_interview_gaps` again.
- Gaps already covered by approved beliefs or previously proposed in an earlier run are automatically skipped, so the second run asks only about remaining gaps.

## Example (Kenji)

1. Kenji invokes `/cl:interview`.
2. The agent calls `harness_get_interview_gaps({ limit: 5 })` and receives 3 ranked gaps (for example `gap:code_review:objective` targeting `doneFirstTime`).
3. The agent asks question 1 naming both the goal ("Ship changes done the first time without follow-up fixups") and the risk ("Missing objective acceptance criteria in context code_review causes rework").
4. After Kenji answers 2 questions and stops, the agent calls `harness_record_interview_answers` with those 2 answers and confirms both are saved with `approval_state: "proposed"` for Kenji to review in My Self.
5. When Kenji runs `/cl:interview` again, those 2 questions are skipped and the agent starts with the remaining gaps.

## Guardrails

- **Strict person isolation:** Every read and write is scoped strictly to the signed-in person's own Clarity API self-model. Kenji's run never reads or writes Mira's self-model or answered history.
- **No auto-approval:** Answers are always submitted as `proposed` (`pending_approval`) and wait for the person's explicit decision.
- **Secret hygiene:** Never paste secrets, API keys, credentials, or private tokens into interview answers or chat proposals.
