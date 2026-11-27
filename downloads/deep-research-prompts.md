# AI Deep Research

البحث المتعمق والمقارنة بين المصادر والتحقق من الاقتباسات والفجوات

Scope a long-running research task, inspect the proposed plan, then verify the report against original evidence.

## Approve the scope before starting

A well-defined scope helps you decide what evidence to check and when a shorter search would be useful.

1. Write a neutral question, population, outcomes, timeframe, publication dates and report audience. Identify original research and appropriate reviews or guidance. Verify what the feature and account can actually access.
2. Open Deep Research in ChatGPT or Gemini where available. Read the proposed plan. Correct broad synonyms, unavailable databases, irrelevance to the target population, unsupported access assumptions and missing exclusion criteria. Select authorized or public sources.
3. Approve the plan after checking the details. If research mode is unavailable, use two or three independent manual searches and log their exact queries, dates and results.

[ChatGPT Deep Research](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt)

[Gemini Deep Research](https://support.google.com/gemini/answer/15719111?hl=en)

Try: [Deep Research on AI in nursing education](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-deep-nursing-education), [Deep Research on medical education methods](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-deep-medical-education)

## Audit the report and revise its conclusion

A polished report may still misstate original findings. Check evidence before reusing any claim.

1. Classify cited sources as primary study, secondary review, guideline, commentary or another source type. Open two important original citations, match title and authors, then trace claim, sample, design, timepoint and access type.
2. Compare studies on the same outcome and keep different interventions and measures separate. Record disagreement and possible explanations as hypotheses. If one source is unavailable, label it and avoid relying on its unverified details.
3. Write a two-sentence conclusion that reflects the study scope. Note one research gap and a transformed follow-up question. Review a second discipline using the same verification steps if you have time.

Try: [Deep Research on AI-assisted learning outcomes](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-deep-learning-outcomes), [Deep Research on patient safety measurement](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-deep-patient-safety), [Deep Research on responsible AI in healthcare](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-deep-responsible-ai), [Deep Research on hallucinations and research reliability](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-deep-hallucinations)

## Practice files

[Research verification worksheet](../materials/nursing-research-worksheet.md)

[Prepared research brief](../materials/prepared-research-brief.md)

## Prompt collection

### Deep Research on AI in nursing education

افحص تطبيقات الذكاء الاصطناعي في التعليم التمريضي وحدد ما تقيسه كل دراسة وما يبقى غير مؤكد.

How have undergraduate nursing courses used AI tutors or feedback tools?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: How have undergraduate nursing courses used AI tutors or feedback tools? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Separate instructional uses, design and measured outcomes. Include regulator or professional guidance for context; distinguish general education as indirect evidence. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Approved plan; criteria; evidence map by use; comparable outcomes; privacy and equity issues; gaps.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Approved plan; criteria; evidence map by use; comparable outcomes; privacy and equity issues; gaps.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** A nursing cohort study is separated from general university evidence on tutoring.

**Common mistake:** Bundling all AI tools into one intervention.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.

### Deep Research on AI-assisted learning outcomes

قارن أثر التعلم المدعوم بالذكاء الاصطناعي حسب أداة القياس وزمن المتابعة ونوع الدراسة.

Under what conditions are AI tutoring tools associated with improved academic learning outcomes?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: Under what conditions are AI tutoring tools associated with improved academic learning outcomes? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Distinguish randomized and observational studies, immediate tests and retention, actual learning and self-reported experience. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Protocol snapshot; outcome and timepoint table; agreements; conflicting studies; evidence limits.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Protocol snapshot; outcome and timepoint table; agreements; conflicting studies; evidence limits.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** Immediate physics post-test results are marked immediate and discipline-specific.

**Common mistake:** Inferring long-term grades from immediate tests.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.

### Deep Research for evidence-based nursing coursework

ابنِ موجزاً تعليمياً قائماً على الأدلة التمريضية مع بيان نوع الأدلة وحدود التعميم.

What publicly accessible evidence informs the selected nursing classroom evidence question?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: What publicly accessible evidence informs the selected nursing classroom evidence question? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Refine PICO and separate original studies, reviews and guidelines. Prioritize meaningful outcomes and applicability limits without patient-specific guidance. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Search log; PICO; source table; effect and uncertainty by outcome; evidence conflicts; academic discussion questions.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Search log; PICO; source table; effect and uncertainty by outcome; evidence conflicts; academic discussion questions.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** A process outcome is differentiated from patient outcome evidence.

**Common mistake:** Turning an academic brief into a clinical recommendation.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.

### Deep Research on medical education methods

قارن طرق التعليم الطبي بالاعتماد على نتائج قابلة للتحقق وتصاميم دراسات واضحة.

How do AI feedback, simulation or retrieval practice compare in health-science teaching settings?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: How do AI feedback, simulation or retrieval practice compare in health-science teaching settings? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Choose one explicit comparator with the learner. Compare curriculum, assessor blinding, outcome instrument and follow-up. Explain when designs prevent synthesis. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Approved scope; education design matrix; outcome evidence; comparability and uncertainty; future question.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Approved scope; education design matrix; outcome evidence; comparability and uncertainty; future question.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** Studies using self-assessed competence are kept separate from OSCE evidence.

**Common mistake:** Treating a satisfaction survey as proof of competence.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.

### Deep Research on patient safety measurement

افحص قياس سلامة المرضى في الدراسات التعليمية مع الانتباه لمعدلات الإبلاغ والتداخلات.

How do published studies measure a given patient-safety education intervention?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: How do published studies measure a given patient-safety education intervention? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Distinguish education outcomes, near misses, reporting systems and documented events. Check denominators, changes in reporting and co-interventions. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Measurement framework; outcome tables; uncertainty and alternative explanations; gaps and follow-up.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Measurement framework; outcome tables; uncertainty and alternative explanations; gaps and follow-up.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** Changes in reporting are acknowledged when interpreting event counts.

**Common mistake:** Confusing increased reporting with increased harm.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.

### Deep Research on responsible AI in healthcare

قيّم أدلة ومبادئ المسؤولية والخصوصية والإنصاف في استخدام الذكاء الاصطناعي في الرعاية الصحية.

What are the evidence, governance approaches and unresolved risks of the specified AI use?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: What are the evidence, governance approaches and unresolved risks of the specified AI use? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Separate audit evidence from policy, ethics guidance, and expert opinion. Compare jurisdiction, sector, deployment status and outcomes such as fairness or privacy. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Source types; dated governance comparison; implementation evidence; unresolved questions.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Source types; dated governance comparison; implementation evidence; unresolved questions.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** WHO governance guidance is presented as normative context, not measured efficacy.

**Common mistake:** Flattening guidance from different jurisdictions into a universal rule.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.

### Deep Research on hallucinations and research reliability

ابحث في موثوقية المخرجات والمراجع المولدة وحدد طرق قياس الأخطاء وحدود المقارنة.

How have researchers tested citation and factual reliability in AI-assisted research workflows?

**Suitable tools:** ChatGPT Deep Research, Gemini Deep Research, Perplexity Research, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: First return a proposed plan for this question: How have researchers tested citation and factual reliability in AI-assisted research workflows? State exclusions, source types, eligible settings, actual access, verification path and expected report. Wait for approval before a long run. After approval, Separate fabricated references, wrong identifiers, quote mismatch and unsupported inference. Capture model/version/date, evaluation sample, benchmark and reference criterion. Open at least two primary citations and check what each actually supports. Identify where the evidence is inconsistent or unavailable.
Structured output: Error taxonomy; study design matrix; comparable error measures; verification protocol; limits.
Independent verification: Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.
Follow-up: Redraft one unsupported conclusion and suggest a narrower research follow-up.

~~~

**Expected output:** Error taxonomy; study design matrix; comparable error measures; verification protocol; limits.

**Verify:** Review search plan before starting. Check two original citations, study design and outcomes, verify relevant identifiers and record any source that could not be opened.

**Example:** One benchmark measures DOI matches while another tests claim support; report them separately.

**Common mistake:** Pooling rates measured with different definitions and datasets.

**Try next:** Redraft one unsupported conclusion and suggest a narrower research follow-up.
