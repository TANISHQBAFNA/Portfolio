# Measurement checklist: SME Banking and Plootus.ai

Filled on 2026-12-29 from the screenshots and case-study text in `public/`, not from the live prototypes.
Nothing here is published.

- **Counted**: visible in the screens.
- **Check**: counted, but part of the path is not in the screenshots. Confirm in the prototype before quoting.
- **Needs you**: the screenshots cannot show it.
- **Next to measure**: needs testers or live product data. No number yet.

## SME Banking

### Countable today

| Metric | Value | Status | Note |
|---|---|---|---|
| Clicks to reach any page (web menu) | 1 click; 2 with groups closed | Counted | The comparison is your own Figma menu (closed groups), not a corporate app. 14 pages show without opening a group. |
| See today's balance | 0 taps | Counted | On the home screen. |
| See what needs approval | 1 tap (Task) | Counted | |
| Approve 1 payment | 2 taps, 1 slide, 6-digit code | Check | Assumes tapping a request opens its details. |
| Batch-approve 5 | 1 long press and 4 taps, then confirm | Check | "Press and hold to approve multiple payments". Confirm screen not shown. |
| Set up monthly salary | About 6 taps, plus amount and date | Check | Steps between Payments and Send Money, and after Confirm, are not shown. |
| Add a payee | 1 tap to start | Needs you | The form after "Add Beneficiary" is not shown. |
| Add a user | At least 4 form steps | Needs you | Access & Roles, then permissions, Limits, Documents. |
| Screens: approve 1 payment | 5 | Check | Home, My Task, Payment Details, Verify, Done. |
| Screens: see balance / see approvals | 1 / 2 | Counted | |
| Required fields: Add User, step 1 | 5 | Counted | Login ID, user type, user group, authentication type, channel access. Later steps add more, including 3 limit fields. |
| Required fields: New Payment | | Needs you | Only amount and start date are visible. No "before" version to compare. |
| Main action on Home, per stage | 1 each | Counted | Solo: Add Beneficiary. First hire: Send Money. 25 people: My Task (starts low on the screen). |
| Sums needed to see own cash before payroll | 0 | Counted | Current account and overdraft are shown separately. |
| Queues to check for pending work | 1 (My Task) | Counted | Filters for payments, beneficiaries, payroll and service requests. |
| Salary setups per year | 1, instead of 12 transfers | Counted | Arithmetic for a monthly salary, not measured use. |
| Deliberate steps before money moves (phone) | 2: slide, then code | Counted | Web shows a single Approve button. Confirm whether a code follows. |
| Where failed validations show | Before opening the run | Counted | "45 transactions, 3 failed validation" in the list. |

### Next to measure (usability test)

Time on task for 5 tasks against a traditional corporate banking flow; first-click accuracy; completion with no hints;
wrong turns; ease rating (1 to 7); cash confidence (1 to 7).

### Next to measure (live product)

Approval turnaround time; batch vs single approvals; reversed payments within 24 hours; users added without bank support;
balance-confusion tickets per 1,000 users; recurring payroll adoption; phone vs web approvals.

## Plootus.ai

### Countable today

| Metric | Value | Status | Note |
|---|---|---|---|
| Steps to a testable agent | 9 questions (Quick Create) or 8 steps (builder) | Counted | No blank-prompt version exists to compare with. |
| Inputs per builder step | Type 1, Personality 6, Messages 4+, Knowledge 5, Safety 2 lists | Counted | Steps 1, 4 and 8 are not in the screenshots. |
| Safety fields before launch | 3 | Counted | Forbidden claims, required disclaimers, bot disclosure line. |
| Clicks to a test call | 2 from the agent panel | Check | Interact with Agent, then Start Test Call. From the end of setup, add opening the agent. |
| Leading question per role view | 1 for each of 4 roles | Counted | Other charts sit below it. |
| Clicks to find the biggest funnel drop | 1 (Funnel Analysis) | Check | Drop of 467 shown in red (sample data). Check no scroll is needed. |
| Clicks to accept or reject a pending user | 1 | Counted | Pinned at the top of User Management. |
| Built-in safeguards | 4 | Counted | Save to draft, missing-safety warning, testing tips, activity log. |

### Next to measure (usability test)

Time to set up a first agent (Quick Create vs builder); time for each role to answer its question; time to name the
biggest funnel drop; trust before launch (1 to 7); understanding of the disclosure line and forbidden claims.

### Next to measure (live product)

Setup completion; drafts reopened and launched; safety rules filled in; warnings dismissed without adding rules;
test calls before launch; edits after a test; days to first booked meeting; meetings per agent; stage conversion
change; early hang-ups; approval time for new teammates; weekly use by role.

## Noticed while counting

The two Add New User images label step 1's button differently. Only s05-access-roles-2 ("Continue to Permissions") is shown on the site; s05-access-roles ("Continue to Functions") is unused.
