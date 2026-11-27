# Gemini Notebook

المذاكرة باستخدام Gemini Notebook والمصادر المرفوعة

Work from authorized lectures and textbook excerpts. Use Chat to question the sources and Studio to practice with generated study aids.

## Start with a permitted source

Google renamed NotebookLM to Gemini Notebook. Use only materials you have permission to upload and keep clinical records out of the notebook.

1. Open the standalone web app. Create a notebook, name it by course and topic, then add the respiratory physiology teaching file or another authorized source. Check that headings, important figures and page locations are present. If upload is unavailable, paste authorized text.
2. Select the relevant source or sources before asking in Chat. For this exercise keep any web discovery or unrelated notes outside the selected set. Specify the learning goal and language. Try the lecture tutor prompt and compare its objectives with the source.
3. Click a citation and read the surrounding passage. Check whether the same scope and wording support the answer. Ask what the selected sources cannot establish.

[Open Gemini Notebook](https://notebook.google.com/)

[Google product naming](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/)

[Use Chat](https://support.google.com/gemininotebook/answer/16179559?hl=en)

Try: [Lecture tutor from start to self-test](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-lecture-tutor), [Extract and write learning objectives](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-objectives), [Find missing information in a notebook](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-missing-info)

## Understand and compare the material

Use Chat for a conversation you can steer. A citation can help locate a passage; you still need to judge its fit.

1. Ask for a beginner explanation of ventilation and diffusion using the practice lecture. Record the English and Arabic terms. Reopen the source before accepting a translation; label course-specific terminology.
2. Ask about one term at a time, then attempt an explanation in your own words. Check that the analogy has a limit. For this source, ventilation moves air and gas exchange involves diffusion across a membrane.
3. When you add an authorized chapter, compare the sources independently. Check editions, definitions and conditions before claiming a contradiction. Use a gap table for unanswered questions.
4. Rebuild one definition or small table yourself. Compare units, row labels and footnotes with the original before using any generated table.

[OpenStax gas exchange reference](https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange)

Try: [Untangle a difficult concept](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-difficult-concept), [Build a bilingual medical glossary](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-glossary), [Compare textbook chapters](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-compare-chapters), [Investigate a source contradiction](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-contradictions), [Extract definitions and key tables](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-tables), [Verify citations against uploaded files](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-citations)

## Generate Studio study aids

Studio generates artifacts from selected sources. Use Chat for instructions that ask for an exact written format, a source audit, or feedback one question at a time. These controls are documented by Google and vary by device, account and edit access.

1. Open Flashcards or Quizzes in Studio. If the customize control is available, select it and enter the short Studio brief from the relevant prompt below. Choose the available source, difficulty and quantity options. If you need a fixed number, a separate cited answer key or a printable front-and-back table, use the Chat instructions.
2. Answer from memory before flipping a card or viewing quiz feedback. Open the matching source for any uncertain answer. Track misses and check whether a generated distractor creates ambiguity.
3. Open or generate a Mind Map where offered. Check two parent-child relationships in the lecture. Use a text outline if Mind Map generation is unavailable.
4. In Studio, select Audio Overview to generate it. Where customization is offered, choose the available format, language and length options and paste the short Studio focus brief. Pause after each idea and recall it unaided. Use Chat separately to prepare written listening questions and trace an audio claim to a source passage.
5. If an artifact or its controls are unavailable, use Chat for a text outline, printable flashcards, a text quiz or a written overview. You can also write the questions or cards yourself and check them against the selected lecture.

[Studio Flashcards and Quizzes](https://support.google.com/gemininotebook/answer/16958963?hl=en)

[Studio Audio Overview](https://support.google.com/gemininotebook/answer/16212820?hl=en)

[Studio and accessibility options](https://support.google.com/gemininotebook/)

[Mobile limitations](https://support.google.com/gemininotebook/answer/16296687?hl=en)

Try: [Make a source-linked flashcard deck](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-flashcards), [Generate exam-style MCQs](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-mcqs), [Prepare and check a mind map](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-mind-map), [Prepare and review an Audio Overview](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-audio)

## Test, explain, and revise

Use your own attempts before feedback. These fictional classroom examples practice concepts and reasoning.

1. Use a short-answer question about the difference between ventilation and diffusion. Give your own answer before requesting the key. Try a fictional case that changes one factor while keeping the question educational.
2. Do a timed mock test with a separate key. Verify any disputed item in the source. Use the oral examiner prompt to practice one answer at a time.
3. Classify your mistakes, then plan a short retrieval session tomorrow and another later if feasible. Change the gap after seeing your recall. Reopen the evidence for each correction.

Try: [Generate fictional case-based questions](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-cases), [Assemble a source-based mock examination](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-mock-exam), [Prepare for an oral examination](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-oral), [Diagnose knowledge gaps from attempts](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-knowledge-gaps), [Build a personalized revision plan](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-revision-plan), [Design spaced repetition from sources](https://get-edtech-ai-learning-hub.vercel.app/#prompt/nb-spacing)

## Practice files

[Respiratory physiology practice source (TXT)](../materials/nursing-lecture-demo.txt)

[Active recall sample lecture (PDF)](../materials/active-recall-lecture.pdf)

## Prompt collection

### Lecture tutor from start to self-test

افهم المحاضرة كاملة خطوة بخطوة، وراجع المفاهيم والمصطلحات بالأدلة من الصفحات المحددة.

Work through a first-year respiratory physiology lecture, then test understanding.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Identify learning objectives, then separate definitions, mechanisms, educational significance and nursing considerations only when supported. Explain prerequisite relationships. Create five recall questions and three fictional application cases; wait until asked to show the key.
Output: Lecture overview; concepts table; bilingual glossary; relationships; misconceptions; separate questions and cited key; three revision priorities.
Verification: Open at least one cited passage per learning objective. Check terms in their original context and flag every claimed case answer with weak support.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Lecture overview; concepts table; bilingual glossary; relationships; misconceptions; separate questions and cited key; three revision priorities.

**Verify:** Open at least one cited passage per learning objective. Check terms in their original context and flag every claimed case answer with weak support.

**Example:** Gas exchange → definition → relationship to diffusion → lecture section → recall question.

**Common mistake:** Treating a plausible nursing action as if the lecture established it.

**Try next:** Test my weakest objective again with a fictional case and withhold the answer.

### Untangle a difficult concept

فكك مفهوماً صعباً إلى خطوات وحدد أين ينتهي التشبيه.

Explain why diffusion and ventilation are different in a lecture.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Identify the exact point of confusion. Explain prerequisite relationships in three steps and give one bounded analogy. Name where the analogy fails. Ask a transfer question and wait.
Output: Prerequisite check; concept sequence; analogy and limit; one application question.
Verification: Open the source paragraph behind each step and check where the analogy departs from the mechanism.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Prerequisite check; concept sequence; analogy and limit; one application question.

**Verify:** Open the source paragraph behind each step and check where the analogy departs from the mechanism.

**Example:** Ventilation moves air; use a distinct source-supported example for diffusion.

**Common mistake:** Using analogy as a literal mechanism.

**Try next:** Show a contrasting example in which the analogy would mislead.

### Explain a lecture to a beginner

ابدأ من مستوى الطالب واشرح النقاط الأساسية بلغة سهلة مع بقاء المصطلحات الطبية.

Start a new physiology module with minimal prior knowledge.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Choose three concepts needed first. Give common-language definitions and one concrete everyday example each, then check prior knowledge with one question at a time.
Output: Starting diagnostic; three accessible explanations; examples; one question per turn.
Verification: Check the terms against headings and ask for a source quotation if a simplification changes meaning.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Starting diagnostic; three accessible explanations; examples; one question per turn.

**Verify:** Check the terms against headings and ask for a source quotation if a simplification changes meaning.

**Example:** A simple definition followed by the original medical term.

**Common mistake:** Introducing ten unfamiliar terms before explaining the first one.

**Try next:** Ask me to restate one explanation in my own words.

### Extract medical terminology

استخرج مصطلحات المحاضرة الطبية واختصاراتها ومعانيها في سياقها.

Collect key terms from a permitted lecture before class.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Extract terms that carry meaning for the objectives. Keep exact spelling, expand abbreviations only where supported, and rank terms as essential or supporting.
Output: Term; abbreviation; definition in context; priority; source location.
Verification: Open the section behind each ambiguous abbreviation. Mark terms whose expanded form is unspecified.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Term; abbreviation; definition in context; priority; source location.

**Verify:** Open the section behind each ambiguous abbreviation. Mark terms whose expanded form is unspecified.

**Example:** An abbreviation row lists the paragraph where its expansion is given.

**Common mistake:** Guessing what an ambiguous abbreviation stands for.

**Try next:** Convert the essential terms into active-recall questions.

### Build a bilingual medical glossary

أنشئ معجماً طبياً ثنائي اللغة يربط المصطلح الإنجليزي بتفسير عربي دون تغيير معناه.

Prepare Arabic and English vocabulary for a physiology module.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Extract 12 important terms. Keep English spellings and add concise Arabic definitions, original usage and distinctions from near-synonyms. Flag provisional translations.
Output: English term; Arabic equivalent; Arabic explanation; use in context; relevant source passage.
Verification: Check terminology with the lecture or course glossary; label translations as explanatory if the source lacks official Arabic wording.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** English term; Arabic equivalent; Arabic explanation; use in context; relevant source passage.

**Verify:** Check terminology with the lecture or course glossary; label translations as explanatory if the source lacks official Arabic wording.

**Example:** Diffusion — الانتشار — definition plus the linked lecture passage.

**Common mistake:** Replacing a specific technical term with a broad Arabic synonym.

**Try next:** Quiz me using the definition and ask me to supply both terms.

### Summarize lecture by lecture

لخص كل محاضرة بمفردها مع روابط للفقرات الأساسية وفجوات كل محاضرة.

Review three lectures from one module in order.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Treat each selected lecture as its own unit. Identify core objectives, definitions and useful examples. Add a separate cross-lecture connection list after individual summaries.
Output: One section per lecture; objectives; five key points; one example; one gap; transition links.
Verification: Verify every lecture attribution. Keep absent objectives marked inferred or unspecified.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** One section per lecture; objectives; five key points; one example; one gap; transition links.

**Verify:** Verify every lecture attribution. Keep absent objectives marked inferred or unspecified.

**Example:** Lecture A introduces a term; Lecture B supplies a worked application.

**Common mistake:** Blending three lectures so their claims cannot be traced.

**Try next:** Create a single revision checklist from the cross-lecture connections.

### Write a detailed study guide

حوّل المحاضرات إلى دليل مذاكرة يوضح المفاهيم والعلاقات والمهام التي تحتاج مراجعة.

Prepare a multi-lecture guide for finals.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Build a study guide by objective, including prerequisite dependencies, definitions, relationships, worked examples and misconceptions. Add a self-test after every topic.
Output: Objective map; core concepts; distinctions; examples; separate questions/key; priority checklist.
Verification: Verify source citations for every concept; compare the guide with the syllabus and flag uncovered objectives.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Objective map; core concepts; distinctions; examples; separate questions/key; priority checklist.

**Verify:** Verify source citations for every concept; compare the guide with the syllabus and flag uncovered objectives.

**Example:** An objective row links to a definition, a practical example and a self-test.

**Common mistake:** Writing a long summary with no way to assess understanding.

**Try next:** Make a two-hour review plan based on the priorities.

### Compare multiple lectures

قارن شرح المحاضرات لنفس الموضوع وحدد الإضافة أو الاختلاف مع مصدر كل نقطة.

Compare a physiology lecture and a later revision lecture.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Align topic terms, definitions, examples and level of detail. Classify apparent differences as added detail, different context, potential contradiction or unresolved.
Output: Topic-by-lecture matrix; matched passages; reasons for differences; student review questions.
Verification: Open both passages and compare scope and date before describing a conflict.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Topic-by-lecture matrix; matched passages; reasons for differences; student review questions.

**Verify:** Open both passages and compare scope and date before describing a conflict.

**Example:** Lecture B adds an example while using the same definition as Lecture A.

**Common mistake:** Assuming any wording difference is a contradiction.

**Try next:** Show one actual disagreement that needs instructor clarification.

### Compare textbook chapters

قارن فصلين من كتابين مع توضيح دور الإصدار والسياق وشرح كل مصدر.

Compare how two authorized textbook chapters teach a mechanism.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Use edition, chapter and section identifiers. Compare scope, terminology, explanation depth and worked examples without blending authors' claims.
Output: Edition and chapter table; same-concept map; terminology differences; cross-reading plan.
Verification: Inspect both editions and exact source excerpts. Mark a missing edition or page explicitly.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Edition and chapter table; same-concept map; terminology differences; cross-reading plan.

**Verify:** Inspect both editions and exact source excerpts. Mark a missing edition or page explicitly.

**Example:** One chapter teaches the mechanism at a different level of detail.

**Common mistake:** Merging chapter claims into one uncited paragraph.

**Try next:** Suggest a reading order with page-level reasons.

### Investigate a source contradiction

تحقق مما إذا كان التعارض حقيقياً أم ناتجاً عن اختلاف السياق أو المصطلحات.

Resolve conflicting statements about an educational measurement.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Quote short relevant excerpts from each selected source. Compare definition, population, conditions, outcome and source date. Offer explanations only as hypotheses.
Output: Claim pair; source locations; matching conditions; conflict status; what evidence could resolve it.
Verification: Inspect context immediately before and after each passage. Report uncertainty when a comparison is impossible.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Claim pair; source locations; matching conditions; conflict status; what evidence could resolve it.

**Verify:** Inspect context immediately before and after each passage. Report uncertainty when a comparison is impossible.

**Example:** Different outcome definitions make an apparent conflict unresolved.

**Common mistake:** Picking the more persuasive phrasing without checking context.

**Try next:** Draft a precise question for my instructor about the disagreement.

### Find missing information in a notebook

حدد المعلومات الناقصة ولا تستنتج تفاصيل لا تدعمها الملفات المرفوعة.

Check whether assigned sources cover the syllabus.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Map each question or objective to supporting source passages. Distinguish fully covered, partly covered and not established. Suggest what type of authorized source to add.
Output: Coverage matrix; source location; missing piece; next source type; priority.
Verification: Search the selected files yourself for one missing item and check whether a diagram was omitted.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Coverage matrix; source location; missing piece; next source type; priority.

**Verify:** Search the selected files yourself for one missing item and check whether a diagram was omitted.

**Example:** The source defines a term but omits an example and a comparison.

**Common mistake:** Assuming a missing citation means a claim is false.

**Try next:** Revise the guide after I add an instructor-approved chapter.

### Extract and write learning objectives

صغ أهدافاً تعليمية قابلة للملاحظة وافصل أهداف المحاضر عن الأهداف المستنتجة.

Convert a lecture introduction to a study plan.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Extract explicit objectives verbatim when short. Where the source implies an objective, propose one measurable action and clearly mark it as inferred.
Output: Objective; explicit or inferred; source; observable performance; one check item.
Verification: Compare with the syllabus and check that each action is assessable.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Objective; explicit or inferred; source; observable performance; one check item.

**Verify:** Compare with the syllabus and check that each action is assessable.

**Example:** Describe a relationship and support it with one cited example.

**Common mistake:** Using vague verbs such as know without a demonstrable outcome.

**Try next:** Align one self-test question with each verified objective.

### Make a source-linked flashcard deck

أنشئ بطاقات قصيرة من المصادر المختارة، واختبر نفسك قبل قلب البطاقة.

Review definitions and distinctions before a health sciences quiz.

**Suitable tools:** Gemini Notebook · Flashcards, Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].

Studio Flashcards: Paste only the next sentence into the customization field if offered.
Make one-question cards on the selected lecture's essential definitions, mechanisms and common confusions. Use bilingual terms where requested.
If you need a printable layout or the artifact lacks source locators, use Chat.

Chat for a printable front-and-back deck: Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
Task: Create one-question cards covering essential definitions, mechanisms and common confusions. Use bilingual terms as requested and one source locator per answer.
Output: Front; short back; topic or difficulty tag; source section where supported.
Verification: Inspect the back of each sampled card and verify the definition against the cited passage.

Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Front; short back; topic or difficulty tag; source section where supported.

**Verify:** Inspect the back of each sampled card and verify the definition against the cited passage.

**Example:** One card tests the difference between two similar terms.

**Common mistake:** Putting several unrelated questions on a single card.

**Try next:** Make a smaller deck from the cards I missed twice.

### Generate exam-style MCQs

ولّد أسئلة اختيار من متعدد بمفتاح منفصل وتبرير لكل بديل من المحاضرة.

Practice application rather than recall alone.

**Suitable tools:** Gemini Notebook · Quizzes, Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].

Studio Quizzes: Paste only the next sentence into the customization field if offered.
Focus on the selected nursing lecture and test both concept recognition and clinical-context application in fictional, educational scenarios. Use one best answer, plausible alternatives and no tricks.
Use Studio's available difficulty and quantity controls. Its artifact format may vary.

Chat for the exact written format: Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
Task: Write 12 one-best-answer questions with four plausible options. Use a mix of concept recognition and application. Avoid tricks, ambiguous language and accidental clues.
Output: Present questions first. When I request the separate key, include rationale for correct and incorrect options and the source and objective per item.
Verification: Try items unaided and independently verify each keyed answer. Replace any item with two defensible answers.

Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Studio quiz for practice, or in Chat exactly 12 questions followed by a separate cited key with rationales on request.

**Verify:** Try items unaided and independently verify each keyed answer. Replace any item with two defensible answers.

**Example:** A factual stem with four same-type options and a cited rationale.

**Common mistake:** Repeating wording from the stem only in the correct option.

**Try next:** Regenerate weak items using a different supported context.

### Create true or false practice

اكتب عبارات صح أو خطأ قابلة للتحقق واطلب تصحيح الجزء الخاطئ بعد الإجابة.

Identify misconceptions about health sciences concepts.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Write eight single-claim statements, balance true and false, and make false items reflect common misconceptions. Avoid absolute wording unless the source uses it.
Output: Numbered statements; separate key; correction and source for each.
Verification: Check that only one clause controls the answer, and that the cited passage resolves it.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Numbered statements; separate key; correction and source for each.

**Verify:** Check that only one clause controls the answer, and that the cited passage resolves it.

**Example:** A false claim is repaired by changing one incorrect relationship.

**Common mistake:** Combining one true and one false claim in the same item.

**Try next:** Ask me to rewrite two false statements using source terminology.

### Generate short-answer questions

درّب نفسك على الإجابات القصيرة مع حدود واضحة ومعايير تصحيح مستندة إلى المحاضرة.

Practice concise written explanations under time limits.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Write six questions specifying scope and answer length. Mix definition, comparison and source-supported application. Wait for my answers before showing feedback.
Output: Prompt and marks; separate model answer; marks per element; source locator.
Verification: Compare model answer and rubric against original content and check for valid alternatives.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Prompt and marks; separate model answer; marks per element; source locator.

**Verify:** Compare model answer and rubric against original content and check for valid alternatives.

**Example:** Compare two terms in two sentences for two marks.

**Common mistake:** Giving marks for facts unavailable in chosen lecture.

**Try next:** Ask one follow-up for a part of my answer that was incomplete.

### Plan and assess essay questions

صمم أسئلة مقالية تعليمية ومعايير تقييم واضحة دون كتابة واجب الطالب.

Rehearse two essay structures from the selected sources.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Create two contrasting essay prompts, one comparing and one evaluating. Provide a rubric with separate levels for logic, evidence, accuracy and nuance. Wait for my outline before giving feedback.
Output: Two prompts; scope boundaries; rubric; feedback criteria and cited evidence map.
Verification: Check each evidence criterion against the uploaded sources and course rubric.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Two prompts; scope boundaries; rubric; feedback criteria and cited evidence map.

**Verify:** Check each evidence criterion against the uploaded sources and course rubric.

**Example:** Evaluate two educational methods with endpoints and limitations named.

**Common mistake:** Supplying a polished essay before a learner attempts an outline.

**Try next:** Assess my outline and suggest one change to the structure.

### Generate fictional case-based questions

استخدم حالات خيالية لتطبيق المفاهيم مع إجابات تعليمية مرتبطة بالمصادر.

Apply lecture mechanisms to a fictional nursing classroom case.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Create three fictional cases with only details needed for the learning goal. Ask for interpretation of a concept or comparison of reasoning. Avoid personalized diagnosis or treatment. Distinguish observations from inference.
Output: Case stem; question; objective; separate answer with reasoning and source; uncertainty note.
Verification: Verify every required inference against the lecture. Remove any needed facts absent from it.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Case stem; question; objective; separate answer with reasoning and source; uncertainty note.

**Verify:** Verify every required inference against the lecture. Remove any needed facts absent from it.

**Example:** A fictional observation prompts interpretation of a physiology mechanism.

**Common mistake:** Giving advice for a real patient or inventing a necessary finding.

**Try next:** Provide a second case that changes one assumption and ask what follows.

### Assemble a source-based mock examination

ابنِ اختباراً تجريبياً موزعاً حسب الأهداف والصعوبة مع مفتاح ودرجات منفصلة.

Practice a 45-minute health sciences examination.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Set an exam blueprint aligned to objectives and time. Mix MCQ, true/false, short answer and one educational case. Use clear scoring weight and balance.
Output: Blueprint; questions without answers; separate marking key and source map; revision scorecard.
Verification: Check item count, total points, time estimates and source coverage. Inspect close distractors.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Blueprint; questions without answers; separate marking key and source map; revision scorecard.

**Verify:** Check item count, total points, time estimates and source coverage. Inspect close distractors.

**Example:** A 45-minute exam maps marks to three objectives and reserves time for one case.

**Common mistake:** Overweighting the easiest topic because it is easiest to generate.

**Try next:** Use my errors to create a personalized 15-minute retest.

### Run an active-recall session

استرجع المفاهيم من الذاكرة قبل مشاهدة الإجابة وقارنها بالمصدر بعد المحاولة.

Recall lecture concepts before rereading notes.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Ask one prompt at a time, beginning with free recall and moving to one application. Wait for my attempt. Provide a hint only if requested, then corrective feedback.
Output: Question; wait; feedback and source; retrieval priority tracker.
Verification: Compare the correction with the cited lecture and retest without hints.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Question; wait; feedback and source; retrieval priority tracker.

**Verify:** Compare the correction with the cited lecture and retest without hints.

**Example:** List three features from memory before checking them.

**Common mistake:** Turning the recall session into passive rereading.

**Try next:** Retest only the concepts I explained incorrectly.

### Tutor with Socratic questions

اطرح سؤالاً موجهاً في كل مرة وانتظر المحاولة قبل إعطاء تلميح أو تقييم.

Reason through a physiology concept step by step.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Ask one diagnostic question, wait, and choose the next question from my reasoning. Offer a smallest useful hint before a full explanation. After two turns, have me transfer the idea to a new example.
Output: One question per turn; adapted hint; evidence-linked feedback; transfer check.
Verification: Verify feedback against the lecture and show one passage supporting the reasoning.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** One question per turn; adapted hint; evidence-linked feedback; transfer check.

**Verify:** Verify feedback against the lecture and show one passage supporting the reasoning.

**Example:** A prompt asks which variable changed and waits for an explanation.

**Common mistake:** Revealing the required reasoning in the first question.

**Try next:** Ask a new transfer question without telling me which formula to use.

### Diagnose knowledge gaps from attempts

حلل محاولاتك لتحديد الفجوات المعرفية وأخطاء القراءة وترتيب المراجعة.

Review my own answers and a verified key after a quiz.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Compare each attempt to the source-grounded key, classify error patterns and distinguish a likely misconception from an isolated slip. Propose targeted practice.
Output: Attempt; observable error; source correction; likely gap; priority; retest.
Verification: Confirm key accuracy before labeling a learning gap and check the pattern across multiple items.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Attempt; observable error; source correction; likely gap; priority; retest.

**Verify:** Confirm key accuracy before labeling a learning gap and check the pattern across multiple items.

**Example:** Two errors show confusion about the same term; one is an isolated calculation slip.

**Common mistake:** Treating a single wrong answer as evidence of a general deficiency.

**Try next:** Create a new item that discriminates between these two possible gaps.

### Build a personalized revision plan

خطط لمراجعة تناسب الوقت المتاح وتخصص جلسات للموضوعات الأضعف.

Plan study after a diagnostic quiz using real available time.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL, EXAM DATE, AVAILABLE STUDY WINDOWS, DIAGNOSTIC ATTEMPTS

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Use [EXAM DATE], [AVAILABLE STUDY WINDOWS] and [DIAGNOSTIC ATTEMPTS]. Prioritize topics using evidence from attempts. Include retrieval, correction, breaks and a contingency window.
Output: Date and duration; objective; retrieval activity; check source; readiness measure; buffer.
Verification: Check each block against the student's availability and compare priorities with diagnosed gaps.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Date and duration; objective; retrieval activity; check source; readiness measure; buffer.

**Verify:** Check each block against the student's availability and compare priorities with diagnosed gaps.

**Example:** A short retrieval block on a weak objective, followed by source correction.

**Common mistake:** Giving equal time to every topic regardless of errors or deadlines.

**Try next:** Rebuild the schedule if I miss one session.

### Design spaced repetition from sources

وزع جلسات الاسترجاع على أيام مختلفة واضبط الفواصل حسب الأداء والموعد النهائي.

Revisit three lecture concepts over one week.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL, AVAILABLE DAYS, EXAM DATE

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Use [AVAILABLE DAYS] and [EXAM DATE]. Choose topics and suitable intervals based on difficulty and recall. Start each session with retrieval and adapt the next interval after the result.
Output: Calendar of reviews; cards or questions; correction step; missed-session fallback.
Verification: Verify dates and source content. Adjust difficult topics to smaller gaps instead of treating one interval as universal.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Calendar of reviews; cards or questions; correction step; missed-session fallback.

**Verify:** Verify dates and source content. Adjust difficult topics to smaller gaps instead of treating one interval as universal.

**Example:** Tomorrow and three days later are feasible for a difficult concept.

**Common mistake:** Scheduling every review the day before the exam.

**Try next:** Reschedule today’s missed review while keeping a buffer.

### Extract definitions and key tables

استخرج تعريفات المحاضرة والجداول المهمة مع الوحدات والهوامش ومكان كل قيمة.

Turn a lecture PDF into a verified study table.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: List definitions with exact referenced phrases where short. Reconstruct relevant tables while preserving row, column, units, footnotes and missing cells. Flag scanned cells that are hard to read.
Output: Definition glossary; reconstructed tables; sources; uncertain cells and unit notes.
Verification: Visually inspect the original table, headings and footnotes for at least three values.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Definition glossary; reconstructed tables; sources; uncertain cells and unit notes.

**Verify:** Visually inspect the original table, headings and footnotes for at least three values.

**Example:** A row preserves the original unit and marks one unreadable cell.

**Common mistake:** Filling a missing cell or silently converting units.

**Try next:** Create three retrieval questions using only verified cells.

### Prepare and check a mind map

خطط لخريطة مفاهيم واربط الفروع بالنص الأصلي مع توضيح نوع العلاقة.

Organize a lecture into a visual map or text outline.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Prepare a map with one root, major branches and supporting relationships. Label each link as example, prerequisite, part or comparison where the source supports it. Review any generated Studio Mind Map using this outline.
Output: Root, ordered branches, relationship labels, source references, review prompts.
Verification: Trace three node relationships to the lecture. Use a plain text outline if Studio generation is unavailable.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Root, ordered branches, relationship labels, source references, review prompts.

**Verify:** Trace three node relationships to the lecture. Use a plain text outline if Studio generation is unavailable.

**Example:** Mechanism → prerequisite relationship → key concept with page number.

**Common mistake:** Using visual proximity as proof of causation.

**Try next:** Ask me to reconstruct one branch from memory.

### Prepare and review an Audio Overview

خصص الملخص الصوتي للمفاهيم الصعبة ثم راجع الادعاءات المهمة في المصادر المرفوعة.

Listen actively to a selected lecture overview.

**Suitable tools:** Gemini Notebook · Audio Overview, Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL, TWO PRIORITY CONCEPTS

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].

Studio Audio Overview: Paste only the next sentence into the focus field if offered.
Focus on [TWO PRIORITY CONCEPTS], preserve the lecture's key terminology, and flag where the selected sources are unclear.
Generate it using Studio's available source, format, length and language controls.

Chat for the written work: Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
Before listening, provide three listening questions based on my objective and the two priority concepts. After I share a claim or paraphrase, identify the relevant source passage and explain any uncertainty. If audio is unavailable, provide a written outline, with the same listening questions as reading questions.
Output: Studio customization brief, three questions and a Chat claim-and-source audit.
Verification: Pause after each priority concept and paraphrase it. Verify two notable claims against the source.

Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Studio focus brief and optional audio artifact, plus three questions and a claim-and-source audit in Chat. A written outline is the fallback.

**Verify:** Pause after each priority concept and paraphrase it. Verify two notable claims against the source; use a text outline if audio is unavailable.

**Example:** Listen for a mechanism, write a one-sentence recall, then verify it.

**Common mistake:** Listening passively and accepting every spoken detail as sourced.

**Try next:** Generate a text recap centered on claims the source can actually support.

### Verify citations against uploaded files

افتح الاقتباس وقارن نص الفقرة مع الادعاء وتحقق من الصفحة والسياق.

Audit a notebook-generated answer before using it in coursework.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Break the answer into independently checkable claims. For each, open the cited passage and compare subject, scope, wording and context. Ask for a better source locator when only the source name appears.
Output: Claim; source and locator; supports/partly/does not/unverified; reason; corrected wording.
Verification: Open the original passage yourself, including surrounding text and footnote when applicable.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Claim; source and locator; supports/partly/does not/unverified; reason; corrected wording.

**Verify:** Open the original passage yourself, including surrounding text and footnote when applicable.

**Example:** A passage supports the definition but leaves an asserted mechanism unresolved.

**Common mistake:** Trusting a citation marker without reading the passage.

**Try next:** Rewrite only the claims marked partly supported or unresolved.

### Prepare for an oral examination

تدرّب على امتحان شفهي بأسئلة متدرجة وتغذية راجعة بعد كل إجابة.

Rehearse a short oral defense of lecture understanding.

**Suitable tools:** Gemini Notebook · Chat

**Required inputs:** STUDENT LEVEL, OBJECTIVE, SOURCE NAMES AND SECTIONS, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as a nursing or health sciences study tutor for [STUDENT LEVEL]. My learning objective is [OBJECTIVE]. Selected sources are [SOURCE NAMES AND SECTIONS]. Preferred output is [ENGLISH, ARABIC, OR BILINGUAL].
    
Use Gemini Notebook Chat with only the relevant uploaded sources selected. Work within the selected sources. Cite the relevant source section, page or citation marker beside important factual claims. For unsupported or conflicting points, name the gap or disagreement instead of filling it. Preserve English medical terms next to Arabic equivalents where helpful. Keep cases fictional and educational.
    
Task: Act as an examiner, ask one question, wait for my spoken or typed response, then ask one follow-up based on a gap. Rate accuracy, explanation and terminology using explicit criteria.
Output: Question; wait; follow-up; short rubric feedback; source-based correction; next priority.
Verification: Check the cited source and replay your own answer to distinguish wording from conceptual gaps.
    
Ask about missing source material if it changes the response. Keep answer keys separate from practice questions. Avoid clinical recommendations beyond the bounds of the educational sources.

~~~

**Expected output:** Question; wait; follow-up; short rubric feedback; source-based correction; next priority.

**Verify:** Check the cited source and replay your own answer to distinguish wording from conceptual gaps.

**Example:** A response explains the relationship but misses one required term from the lecture.

**Common mistake:** Showing model answers before the simulated examination.

**Try next:** Run a second attempt with a new case and the same scoring criteria.
