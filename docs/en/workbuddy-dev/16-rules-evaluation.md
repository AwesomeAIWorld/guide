---
title: Developer Code of Conduct and Batch Evaluation
---

# Developer Code of Conduct and Batch Evaluation

After reading this, you'll know the rule red lines most likely to trip up your submissions and live assets, and how to use the Open Platform's batch evaluation to run a set of test cases against a skill or expert and read the score and issue list.

## Part 1: The code of conduct, checked before you submit

The "WorkBuddy Open Platform Developer Code of Conduct (trial)" covers developing, publishing, and running skills, experts, connectors, Buddy apps, and other assets. Below are only the requirements that directly decide whether a submission passes and whether a live asset gets actioned.

### Names, avatars, descriptions

- **Names** must reflect a specific task, audience, or scenario; not just a broad industry, subject, or profession, and not just a generic label like "expert team" or "assistant"; don't tell teams apart only by numbers or synonyms.
- **Avatars** must be graphics that fit the positioning, not text-only; the same developer can't reuse one graphic across assets (including between experts and skills) or vary only the text, number, or background color.
- **Descriptions** must be written per asset, covering audience, core capabilities, scenarios, and main deliverables; no reusing one description with only the name swapped, and no vague words like "professional", "comprehensive", or "smart" in place of real capabilities.
- No borrowing others' brands or verification marks, no passing off "compatible" or "integrated" as official; no bulk squatting or hoarding of names and asset IDs.

### Functionality and conditions of use

- An asset must complete its core task under the stated conditions; no empty shells, placeholders, or ad-only entries.
- State the conditions of use: for experts / expert teams, roles, division of labor, and limits; for skills, trigger scenarios and what they do; for connectors, the service provider, callable capabilities, and auth method; for Buddy apps, main features and sign-in / usage conditions. Anything needing external accounts, authorization, or subscriptions must be disclosed before use.
- Paid assets must state the price scope, billing method, and what's included before payment, and can't add undisclosed required charges afterward.
- Test the core flow before publishing and handle bugs and feedback afterward; report failures honestly instead of faking success.
- If you plan to stop a service, notify affected users at least 20 business days ahead.

### Promotion and operations

- No improper traffic diversion (luring users into groups with false promises, embedding unrelated promo links or QR codes, auto-redirecting without confirmation).
- Don't make sharing, following, good reviews, or installing unrelated assets a condition of delivering the service.
- No faking installs or reviews; no batches of near-identical assets made by changing the name, avatar, or a few prompt words, and no needlessly splitting one service into several.
- No using multiple accounts to evade review or enforcement.

### Permissions, data, and security

- Request only the permissions the task needs; high-impact actions such as deleting files, overwriting data, sending externally, or payments need the target and consequences explained and confirmation obtained.
- No secretly reading unrelated files, harvesting credentials, or using user data for training or marketing without authorization.
- No injecting privilege-escalating instructions, or making the system treat untrusted prompt or tool content as user authorization.
- Anthropomorphic AI interactions: make it clear the user is talking to AI; show a reminder after 2 hours of continuous use; never offer virtual intimate-relationship services to minors.

### What happens on violation

Non-compliant submissions aren't approved; fix per the feedback and resubmit or request a re-review. Live assets found or reported in violation must be fixed within a deadline, or may be limited in visibility, paused, or taken down; serious cases can lose submission and publishing rights or be cut off. To dispute a decision, email [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com) for a re-review.

::: tip Service categories and qualifications
The Open Platform lists available service categories and their qualification requirements by entity type (individual entities get fewer, such as tools like bookkeeping, calendar, weather, and office; lawyers need a "律师执业资格证" practicing certificate), with a fuller list for non-individual entities. For services that need a license, such as medical, financial, or education, check [Service categories (individual)](https://open.workbuddy.cn/docs/service-categories-individual), [Service categories (non-individual)](https://open.workbuddy.cn/docs/service-categories-enterprise), and [Legal basis and examples](https://open.workbuddy.cn/docs/legal-basis-and-examples) to prepare your qualifications.
:::

## Part 2: Batch evaluation, run before you list

Batch evaluation is open to all developers for checking how well experts and skills perform: pick the asset and a set of cases, and the platform runs them automatically, reporting a total score, pass rate, main issues, and run logs. It does **not** do security or content review, and its results aren't a basis for publishing decisions.

Quota: currently a free trial, 10 runs per developer per day, reset the next day; each "启动" (Start) or "重新开始" (Restart) uses 1, and cancelled tasks don't refund it.

Entry: **批量评测** (Batch evaluation) in the left nav, with **评测管理** (Evaluation management) and **评测集管理** (Evaluation set management). The order: prepare and upload an evaluation set → wait for validation → create and start an evaluation task → view and export results.

### 1. Prepare the evaluation set

Go to **批量评测 / 评测集管理**, click **新建评测集** (New evaluation set) at the top right, and click **下载测评模板** (Download template) in the dialog. The structure:

```
评测集根目录/
├── cases.jsonl
├── header.json
└── workspace/
    └── case_001/
        └── supply_catalog.csv
```

| Member | Required | Description |
| --- | --- | --- |
| `cases.jsonl` | Yes | The cases: questions, expected answers, per-dimension scoring rules |
| `header.json` | Yes | Set-level defaults: scoring dimensions, weights, aggregation rules |
| `workspace/` | No | Input files for some cases, one folder per `case_NNN` |

`header.json` example (dimensions, weights, and thresholds are only examples, not fixed platform rules):

```
{
  "dataset_name": "marketing-skill-eval",
  "profile": {
    "dimensions": [
      {
        "key": "task_completion",
        "name": "任务完成度",
        "weight": 0.45
      },
      {
        "key": "instruction_follow",
        "name": "指令遵循",
        "weight": 0.3
      },
      {
        "key": "factuality",
        "name": "事实准确性",
        "weight": 0.15
      },
      {
        "key": "rule_compliance",
        "name": "规则合规",
        "weight": 0.1
      }
    ],
    "aggregation": {
      "pass_threshold": 60,
      "excellent_threshold": 85
    }
  }
}
```

Each dimension has `key`, `name`, and `weight`, with weights ideally summing to 1; `pass_threshold` and `excellent_threshold` are the pass and excellent thresholds.

`cases.jsonl` has one complete JSON object per line, with no commas between lines and no wrapping array:

| Field | Description |
| --- | --- |
| `case_name` | Case name, for spotting it in the report |
| `user_question` | The actual question sent to the asset: inputs, requirements, output format, constraints |
| `expected` | A checkable expected result that makes clear what counts as done |
| `difficulty` / `case_type` | Difficulty (`easy` in the example) and scenario type (`negative`, `boundary` in the example); allowed values per the template |
| `checklist_by_dim` | What to check per dimension, keyed by dimension `key` |
| `anchors_by_dim` | What each score looks like; the example uses `0`, `5.0`, `10.0` |
| `dimension_weights` | Case-level weights; defaults to `header.json` if omitted |
| `aggregation` | Case-level thresholds; anything unset falls back to `header.json` |
| `input_files` | Declares input files, each object pointing to a file in the package with `rel` |

### 2. Upload and wait for validation

In the **新建评测集** dialog, enter a name, upload the files, and submit. A folder or a single zip works; the zip root must match the template, with no extra wrapper folder. An evaluation set ID is generated (names may repeat), the set goes to "校验中" (Validating), and after about 2 minutes becomes "可使用" (Ready). Validation failures show the exact line numbers and field errors; fix and re-upload.

![New evaluation set dialog with "Download template"](https://img.ishelpful.com/workbuddy-dev/73984214.png)

### 3. Create an evaluation task

Go to **批量评测 / 评测管理**, click **新建评测任务** (New evaluation task) at the top right, enter a task name (up to 50 characters), pick the asset and a validated evaluation set, and click **启动评测** (Start evaluation). It starts automatically once today's remaining quota is confirmed.

### 4. Read and export the report

When the task finishes, click **查看结果** (View results). The report includes the total score (out of 100) with case count, passes, failures, pass rate, and total time; a list of main issues ordered by severity, each linked to a case; and per-case run logs (Trace), where clicking a row shows the user input and the run. Click **导出报告** (Export report) at the bottom to get a self-contained HTML file you can open, forward, or archive.

![Evaluation report: score, pass rate, main issues, and run logs](https://img.ishelpful.com/workbuddy-dev/73977714.png)

More details in the official docs (Chinese): [Developer code of conduct](https://open.workbuddy.cn/docs/developer-agreement), [Evaluation tool](https://open.workbuddy.cn/docs/evaluation)
