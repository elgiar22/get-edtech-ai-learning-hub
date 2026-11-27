# Personal Assistant & Automation

مساعد دراسي، تنظيم الوقت، الجدولة والأتمتة، ومتابعة أبحاث التمريض

Plan academic work, verify a real reminder if a provider supports it, and monitor research with a transparent search log.

## Understand assistants, agents, and automations

Start with a small job you can check, such as a private reminder using fictional content.

1. A chatbot responds in conversation. A personal assistant uses instructions and available context to organize ongoing work. An AI agent may select and use permitted tools across steps. Agentic AI describes systems that pursue goals in steps with some autonomy. Multi-agent systems involve multiple agents coordinating roles or outputs.
2. Automation runs defined actions when a trigger occurs. A scheduled task has a time trigger, which can be one-time or recurring. A calendar notification reminds you to do work. A recurring AI run may do work within the provider’s available permissions and limits.
3. Record five distinct statuses: drafted, explicitly approved, saved and verified, completed with run evidence, or failed with a reason. Pause future runs or delete a test when finished. Inspect any already-running action separately.

Try: [Personal assistant](https://get-edtech-ai-learning-hub.vercel.app/#prompt/original-35), [Action approval](https://get-edtech-ai-learning-hub.vercel.app/#prompt/original-56), [Draft a daily study reminder](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-daily-reminder)

## Plan the semester, week, and exam

Start with the official syllabus and estimate study blocks around fixed commitments.

1. Work backward from the exam and deadlines. Each week choose a small number of priorities, independent practice and a buffer. Use the restored framework guide to select SMART goals, time blocking or a weekly review.
2. Use the fictional exam timetable to plan three study blocks and one spaced reminder. State the exact local start, IANA timezone Africa/Cairo, recurrence or end date, notification channel, and manual fallback.
3. Change one deadline after planning. Keep confirmed obligations, record what moves and check the next review. For a research project, plan milestones and supervisor decisions separately from confirmed agreements.

Try: [Plan a university semester](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-semester), [Plan an academic week](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-weekly), [Prepare for an examination](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-exam), [Draft spaced repetition reminders](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-spacing-reminder), [Reschedule missed study blocks](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-missed), [Prepare a research supervisor meeting](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-supervisor)

## ChatGPT Scheduled Tasks walkthrough

Account plans and workspace settings govern access, scheduling precision, limits and notifications. Check the visible feature and help page for your account.

1. Draft a harmless reminder with [exact date], [local time], Africa/Cairo, recurrence and notification expectations. Use this prompt to review the draft first. Approve only the exact text and schedule you want to try.
2. After approval, use the provider’s Scheduled interface or supported chat controls to create the task. Verify it appears with the expected next occurrence and time zone. Confirm notification settings and device permissions. For mobile push notifications, the official guide says to create a task in a supported mobile app and grant notification permission if prompted.
3. Open the saved task to edit the text or date. Check the saved next occurrence after editing. Pause it when you want later runs suspended, resume when appropriate, or delete the test task to cancel it.
4. Use a near-term test to check run history and delivery independently. If creation or delivery fails, record the visible reason and use the manual option. Let the provider display what was actually saved or run.

[Official ChatGPT Scheduled Tasks help](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)

[ChatGPT Scheduled page](https://chatgpt.com/schedules)

Try: [Draft a daily study reminder](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-daily-reminder), [Track academic deadlines](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-deadline)

## Gemini Scheduled Actions walkthrough

Gemini documents schedules in chat and a distinct task mode. Eligibility, account settings and device controls differ. The instructions below follow the official guide and use a harmless test action.

1. In Gemini chat, check eligibility and whether History is on. Set an exact local date, time, time zone, recurrence and fictional reminder text. Review the draft and approve only the harmless test action you intend to create.
2. On the web, open Scheduled from the sidebar after creation. Confirm the saved instructions, time and recurrence. On mobile, check for Scheduled in the app menu and review its notification settings.
3. On the web Scheduled page, open the schedule, edit its details and select Save. Use More for Pause, Resume or Delete. Reopen the record after any change and check the actual output or notification separately.
4. For Gemini task mode, follow the separate task-mode documentation. If the documented controls are absent or you need a manual alternative, use a phone or calendar.

[Gemini chat scheduled actions](https://support.google.com/gemini/answer/16316416?hl=en)

[Gemini task mode schedules](https://support.google.com/gemini/answer/17094710?hl=en)

Try: [Draft a daily study reminder](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-daily-reminder), [Draft spaced repetition reminders](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-spacing-reminder)

## Monitor nursing literature safely

Begin with a verified search or one manual run before duplicating a recurring schedule.

1. Write a narrow search covering the same population and topic each week. Set first run and recurrence, e.g. weekly Friday 17:00 Africa/Cairo. Deduplicate by DOI/PMID or normalized title and distinguish newly published, newly indexed and previously seen records.
2. Record the search date, exact query, actual databases and inaccessible sources. Summarize original studies with design, outcome, limitations and verified links. Report zero new items if applicable. Use one useful follow-up question.
3. If the AI provider cannot access the needed database, sign into My NCBI and use Create alert on a verified PubMed query. Reopen saved settings and check alert frequency, email, and next result. Synthesize manually from actual alerts. A missed run gets a visible failure record and a manual catch-up.
4. For a local alternative, create a repeating phone or calendar reminder and verify it in day/week view. Set notification permissions. Edit the intended occurrence or whole series; use pause where offered or delete the series to cancel.

[PubMed Create Alert and search help](https://pubmed.ncbi.nlm.nih.gov/help/#create-an-email-alert-for-a-search)

Try: [Draft weekly nursing research monitoring](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-literature-monitor), [Summarize newly located nursing research](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-research-digest), [Review weekly learning progress](https://get-edtech-ai-learning-hub.vercel.app/#prompt/plan-weekly-review)

## Practice files

[Fictional exam schedule (TXT)](../materials/exam-schedule-scenario.txt)

[Schedule and run checklist (Markdown)](../materials/automation-checklist.md)

## Prompt collection

### Plan an academic week

وزع الدراسة الأسبوعية ضمن الالتزامات الفعلية وحدد الأولويات وفترات الراحة.

Make a realistic week around nursing lectures and assignments.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Map priorities to time blocks, reserve recovery time and identify one item to defer. Use time blocking and a short weekly review.
    
Output: Seven-day table with objective, block, estimated minutes, breaks and backup.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Check overlaps, travel and assignment dates against your calendar.
Follow-up: Adapt the plan if Tuesday's free block disappears.

~~~

**Expected output:** Seven-day table with objective, block, estimated minutes, breaks and backup.

**Verify:** Check overlaps, travel and assignment dates against your calendar.

**Example:** Tuesday: 30 minutes of recall after lectures plus one catch-up block.

**Common mistake:** Scheduling study during a fixed clinical class.

**Try next:** Adapt the plan if Tuesday's free block disappears.

### Plan a university semester

خطط للفصل الدراسي عبر مراحل قابلة للمتابعة وأضف وقتاً احتياطياً للتسليمات.

Plan backwards from assessments and graduation milestones.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Group syllabus obligations into weeks. Work back from deadlines, group prerequisites and reserve review and contingency weeks.
    
Output: Semester timeline; milestones; workload peaks; individual weeks to recheck; risks.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Cross-check every date with the official syllabus and mark estimated dates visibly.
Follow-up: Turn the next two weeks into specific SMART study goals.

~~~

**Expected output:** Semester timeline; milestones; workload peaks; individual weeks to recheck; risks.

**Verify:** Cross-check every date with the official syllabus and mark estimated dates visibly.

**Example:** Outline due week 4, draft review week 7, revision buffer week 8.

**Common mistake:** Treating an unknown deadline as a confirmed date.

**Try next:** Turn the next two weeks into specific SMART study goals.

### Schedule lecture preparation and review

خطط للتحضير قبل المحاضرات والمراجعة بعدها دون مزاحمة أوقات الحضور.

Add short preparation and retrieval sessions around a lecture timetable.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, LECTURE TIMES AND TOPICS

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [LECTURE TIMES AND TOPICS] to plan a pre-class question, one post-class retrieval activity and a later check for each lecture.
    
Output: Lecture row; prep time; recall block; source for checking; next review.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Confirm room-free windows and travel time; pair each activity with lecture objectives.
Follow-up: Design one recall question for each review block.

~~~

**Expected output:** Lecture row; prep time; recall block; source for checking; next review.

**Verify:** Confirm room-free windows and travel time; pair each activity with lecture objectives.

**Example:** Wednesday lecture followed by a short source-checked review Thursday morning.

**Common mistake:** Allocating more prep than the learner can realistically complete.

**Try next:** Design one recall question for each review block.

### Plan assignment deadlines

قسم كل واجب إلى مسودة ومراجعة وتحقق من المراجع مع مواعيد داخلية واقعية.

Manage overlapping deadlines with due dates and rubrics.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Work backwards from each submission deadline. Set research, outline, draft, source check and editing milestones. Include time for feedback.
    
Output: Deadline table; dependencies; internal due dates; submission checklist.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Verify time zone and deadline in the course portal; label confirmed and assumed dates.
Follow-up: Reschedule two drafts after a new assignment is added.

~~~

**Expected output:** Deadline table; dependencies; internal due dates; submission checklist.

**Verify:** Verify time zone and deadline in the course portal; label confirmed and assumed dates.

**Example:** Friday deadline; verified references on Wednesday; final review Thursday.

**Common mistake:** Confusing an internal draft target with the official deadline.

**Try next:** Reschedule two drafts after a new assignment is added.

### Prepare for an examination

خطط للامتحان اعتماداً على الأهداف والتشخيص والممارسة لا عدد ساعات القراءة فقط.

Prepare for a nursing exam from a syllabus and diagnostic results.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Map supported topics to assessment weights and knowledge gaps, then assign recall, mixed practice, error correction and buffer.
    
Output: Dated study plan; topic weights; verification sources; progress measures; pre-exam contingency.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Use official exam date and scope; check answers against authorized material.
Follow-up: Design a 20-minute mock exam for my weak objective.

~~~

**Expected output:** Dated study plan; topic weights; verification sources; progress measures; pre-exam contingency.

**Verify:** Use official exam date and scope; check answers against authorized material.

**Example:** Day 3 retests missed concepts before adding new review topics.

**Common mistake:** Re-reading equally across all topics without testing understanding.

**Try next:** Design a 20-minute mock exam for my weak objective.

### Personalize revision from errors

عدّل خطة المراجعة حسب الأخطاء المؤكدة والوقت المتاح وحدد طريقة التحقق من التقدم.

Use a recent practice test to revise priorities.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Classify mistakes as concept, reading, recall or procedure. Prioritize patterns and assign one retest, source and estimate per topic.
    
Output: Weak-topic list; targeted tasks; times; retest criterion; contingency.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Confirm key accuracy and measure change with a new question rather than the same item.
Follow-up: Adapt the next interval if I miss the retest.

~~~

**Expected output:** Weak-topic list; targeted tasks; times; retest criterion; contingency.

**Verify:** Confirm key accuracy and measure change with a new question rather than the same item.

**Example:** Two mistaken definitions prompt one contrast exercise and a new item.

**Common mistake:** Treating repeated recognition of the same question as improved recall.

**Try next:** Adapt the next interval if I miss the retest.

### Draft spaced repetition reminders

صغ مسودات تذكير متباعدة مبنية على أداء الاسترجاع والوقت المتاح.

Prepare reminders for selected study cards before an exam.

**Suitable tools:** ChatGPT Scheduled Tasks, Gemini Scheduled Actions, Manual calendar / phone, PubMed alerts (manual setup)

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, TOPICS, RECALL RESULTS, EXAM DATE

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [TOPICS, RECALL RESULTS, EXAM DATE]. Choose suitable starting intervals and a correction task. Explain when to shorten or lengthen the next interval and include a manual version.
    
Output: Reminder draft per date; topic; retrieval task; check source; recurrence or review condition.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Check conflicts and the saved next occurrence after approval. Confirm actual delivery separately.
Follow-up: Make a non-recurring reminder for my hardest topic.

~~~

**Expected output:** Reminder draft per date; topic; retrieval task; check source; recurrence or review condition.

**Verify:** Check conflicts and the saved next occurrence after approval. Confirm actual delivery separately.

**Example:** Thursday 18:00 Africa/Cairo; recall two concepts and check pages 4–6.

**Common mistake:** Using a universal spacing schedule irrespective of difficulty.

**Try next:** Make a non-recurring reminder for my hardest topic.

### Draft a daily study reminder

اكتب تذكيراً يومياً قصيراً وراجع التاريخ والمنطقة الزمنية والتنبيه قبل التفعيل.

Prepare a short daily retrieval reminder for one week.

**Suitable tools:** ChatGPT Scheduled Tasks, Gemini Scheduled Actions, Manual calendar / phone, PubMed alerts (manual setup)

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Write a reusable five-minute reminder and choose start, stop or review date. Show a one-time test option and manual calendar alternative.
    
Output: Title; short text; start; recurrence; end; time zone; notification and verification plan.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Verify the provider confirmation and the schedule list, then check the test run separately.
Follow-up: Show me where to pause it or change just the next run.

~~~

**Expected output:** Title; short text; start; recurrence; end; time zone; notification and verification plan.

**Verify:** Verify the provider confirmation and the schedule list, then check the test run separately.

**Example:** One week beginning Monday, with a five-minute source-checked recall task.

**Common mistake:** Assuming a text response saved or delivered a reminder.

**Try next:** Show me where to pause it or change just the next run.

### Review weekly learning progress

راجع ما أُنجز وما تم التحقق منه وخطط لاختبار قصير وأولوية واحدة للأسبوع المقبل.

Reflect on study outputs at the end of the week.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Compare planned and actual work. Ask which concept I can explain unaided, which claims I verified, what to do yourself or defer, and what one change is realistic.
    
Output: Progress table; one recall question; carryover priorities; next week's anchor; brief reflection.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Use actual work and attempts rather than time or tool use as the only measure.
Follow-up: Draft a weekly reminder for this check-in and keep it pending.

~~~

**Expected output:** Progress table; one recall question; carryover priorities; next week's anchor; brief reflection.

**Verify:** Use actual work and attempts rather than time or tool use as the only measure.

**Example:** Finished a worksheet but could not explain a key term; plan a retest.

**Common mistake:** Equating consumed study material with verified understanding.

**Try next:** Draft a weekly reminder for this check-in and keep it pending.

### Adapt an existing learning plan

غيّر الخطة على ضوء الأداء والوقت واذكر بوضوح ما سيتأجل ولماذا.

Change study blocks after an unexpected result or timetable change.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, ORIGINAL PLAN, NEW CONSTRAINT, LEARNING EVIDENCE

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [ORIGINAL PLAN, NEW CONSTRAINT, LEARNING EVIDENCE]. Compare revised options, preserve must-do milestones and move one lower-priority task with a clear reason.
    
Output: Before/after table; retained goals; moved or shortened tasks; consequences; next check.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Check deadlines and remaining study minutes against the updated timetable.
Follow-up: Ask me which changed tradeoff is least acceptable.

~~~

**Expected output:** Before/after table; retained goals; moved or shortened tasks; consequences; next check.

**Verify:** Check deadlines and remaining study minutes against the updated timetable.

**Example:** Shorten a reading block to preserve the next day's practice assessment.

**Common mistake:** Moving a fixed deadline or claiming external schedules changed.

**Try next:** Ask me which changed tradeoff is least acceptable.

### Reschedule missed study blocks

أعد جدولة الدراسة الفائتة مع الحفاظ على مواعيد التسليم وفترة الراحة.

Recover from a missed study session without overloading tomorrow.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, MISSED TASKS AND DELIVERY RISK

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [MISSED TASKS AND DELIVERY RISK]. Triage by importance and urgency, combine compatible tasks, carry only feasible items and record deferrals.
    
Output: Task; new time; target; reason; backlog; affected deadlines; recovery check.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Review actual open time and verify any saved reminder edits independently.
Follow-up: Show what can be dropped if another evening is lost.

~~~

**Expected output:** Task; new time; target; reason; backlog; affected deadlines; recovery check.

**Verify:** Review actual open time and verify any saved reminder edits independently.

**Example:** Move a missed recall check to a short available window without doubling the next day.

**Common mistake:** Automatically shifting every task to the next free day.

**Try next:** Show what can be dropped if another evening is lost.

### Track academic deadlines

أنشئ سجل مواعيد أكاديمية وراجع التنبيهات والفارق بين الموعد الداخلي والرسمي.

Build a tracker for coursework and clinical-class requirements.

**Suitable tools:** ChatGPT Scheduled Tasks, Gemini Scheduled Actions, Manual calendar / phone, PubMed alerts (manual setup)

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, OFFICIAL DEADLINES, INTERNAL MILESTONES, ADVANCE WARNING

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [OFFICIAL DEADLINES, INTERNAL MILESTONES, ADVANCE WARNING]. Prepare dated checkpoints and deduplicate conflicting reminders. Mark unclear portal deadlines for confirmation.
    
Output: Tracker; confirmation status; proposed notification dates; next review; manual alternatives.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Compare all entries with the authoritative course portal and confirm local time.
Follow-up: Draft a calendar entry for only the next confirmed deadline.

~~~

**Expected output:** Tracker; confirmation status; proposed notification dates; next review; manual alternatives.

**Verify:** Compare all entries with the authoritative course portal and confirm local time.

**Example:** A Friday official deadline with a Wednesday personal review checkpoint.

**Common mistake:** Treating a deadline copied from AI as official evidence.

**Try next:** Draft a calendar entry for only the next confirmed deadline.

### Draft weekly nursing research monitoring

خطط لرصد أسبوعي لأبحاث التمريض بمراجع قابلة للتحقق ومنع التكرار وذكر قواعد البيانات غير المتاحة.

Monitor new research on simulation in nursing education.

**Suitable tools:** ChatGPT Scheduled Tasks, Gemini Scheduled Actions, Manual calendar / phone, PubMed alerts (manual setup)

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, TOPIC AND QUERY, DAY/TIME

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

For each approved run search only sources actually accessible for [TOPIC AND QUERY]. Set [DAY/TIME], window from last verified run, and saved report log. Deduplicate by DOI/PMID or normalized title, separate online-first updates and retractions, prefer original peer-reviewed work and relevant reviews. Record searched date, actual query, blocked sources, population, design, findings and limitations. Include a no-new-evidence report and one follow-up question. Keep records educational and avoid patient information or personalized advice.
    
Output: Draft schedule; weekly evidence report with publication dates and verified links; access log; duplicates excluded; what changed; one follow-up question.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Review the proposed query and compare previous reports. Verify saved provider state separately, then open an original citation from each actual run. For unsupported search use a saved PubMed alert and run the synthesis manually.
Follow-up: Make a reproducible PubMed query and manual checking worksheet.

~~~

**Expected output:** Draft schedule; weekly evidence report with publication dates and verified links; access log; duplicates excluded; what changed; one follow-up question.

**Verify:** Review the proposed query and compare previous reports. Verify saved provider state separately, then open an original citation from each actual run. For unsupported search use a saved PubMed alert and run the synthesis manually.

**Example:** Friday at 17:00 Africa/Cairo; new results since last run, verified IDs and a no-result path.

**Common mistake:** Treating a session prompt as a real schedule or claiming it searched PubMed without access.

**Try next:** Make a reproducible PubMed query and manual checking worksheet.

### Summarize newly located nursing research

لخص الدراسات التمريضية الجديدة من قائمة موثقة مع تمييز النتائج الحديثة عن الدراسات المكررة.

Turn a weekly alert list into a small evidence digest.

**Suitable tools:** ChatGPT Scheduled Tasks, Gemini Scheduled Actions, Manual calendar / phone, PubMed alerts (manual setup)

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, VERIFIED ALERT RESULTS AND PREVIOUS DIGEST

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [VERIFIED ALERT RESULTS AND PREVIOUS DIGEST]. Deduplicate publications, note design, access and study setting, distinguish abstracts from full text, and link key claims to original verified sources. Leave unavailable data blank.
    
Output: New study table; what changed; limitations and competing findings; old/duplicate items; one follow-up.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Confirm DOI/PMID and publication date and check the original method or label unavailable full text.
Follow-up: Flag papers relevant enough to take to my supervisor.

~~~

**Expected output:** New study table; what changed; limitations and competing findings; old/duplicate items; one follow-up.

**Verify:** Confirm DOI/PMID and publication date and check the original method or label unavailable full text.

**Example:** A paper reports a self-confidence measure; its design and setting constrain interpretation.

**Common mistake:** Confusing a newly indexed old paper with newly published evidence.

**Try next:** Flag papers relevant enough to take to my supervisor.

### Plan research project milestones

قسّم مشروع البحث إلى مراحل ذات مخرجات واضحة وتحقق من التبعيات والموافقات.

Organize an eight-week undergraduate review project.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Plan question refinement, protocol review, pilot search, screening, extraction, synthesis, writing and revision. Assign deliverables, effort, approvals and buffers. Mark permissions as pending.
    
Output: Milestone register; due date; dependency; definition of done; risk; next action.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Confirm approvals, database access and supervisor feedback timing.
Follow-up: Design the next milestone with a realistic deliverable and fallback.

~~~

**Expected output:** Milestone register; due date; dependency; definition of done; risk; next action.

**Verify:** Confirm approvals, database access and supervisor feedback timing.

**Example:** Complete a pilot search before finalizing query rules, then log changes.

**Common mistake:** Skipping a dependency such as source access or ethics review.

**Try next:** Design the next milestone with a realistic deliverable and fallback.

### Prepare a research supervisor meeting

جهز اجتماع المشرف بملخص التقدم والأدلة والقرارات المطلوبة وأسئلة محددة.

Prepare for a 20-minute graduation-project meeting.

**Suitable tools:** ChatGPT, Gemini, Manual calendar / phone

**Required inputs:** PROGRAM AND PRIORITIES, AVAILABLE TIME AND FIXED COMMITMENTS, EXACT DATES, START DATE, IANA TIME ZONE, E.G. AFRICA/CAIRO, ENGLISH, ARABIC, OR BILINGUAL, PROJECT STATUS AND VERIFIED EVIDENCE

**Output language options:** English, Arabic, Bilingual

~~~text

Act as my university study and research planning assistant. My program and priorities are [PROGRAM AND PRIORITIES]. Keep the plan within my real availability [AVAILABLE TIME AND FIXED COMMITMENTS]. Use my deadlines [EXACT DATES]. Start on [START DATE] in [IANA TIME ZONE, E.G. AFRICA/CAIRO]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Use [PROJECT STATUS AND VERIFIED EVIDENCE]. Produce a short agenda, one evidence table, decisions needing guidance, proposed next actions and blank fields for agreed owners and dates.
    
Output: Agenda with minutes; evidence links; three decisions; next steps and draft follow-up.
Ask about missing dates, recurrence or access. Label estimated times as estimates. Use fictional or non-sensitive information. Separate a plan or reminder draft from explicit approval, an actually saved schedule and an observed completed or failed run. If a reminder is relevant, show the text, exact local start, time zone, recurrence/end and notification expectations. Wait for explicit approval of the specific action. If the feature is unavailable, provide a manual option. Verify the saved record and run independently before reporting either status.
    
Verification: Verify that the agenda uses current milestones and original references; write actual decisions after the meeting.
Follow-up: Draft a concise meeting summary from my actual notes.

~~~

**Expected output:** Agenda with minutes; evidence links; three decisions; next steps and draft follow-up.

**Verify:** Verify that the agenda uses current milestones and original references; write actual decisions after the meeting.

**Example:** Discuss whether the outcome measure fits, with two verified study examples.

**Common mistake:** Inventing supervisor agreement or sending an unapproved email.

**Try next:** Draft a concise meeting summary from my actual notes.
