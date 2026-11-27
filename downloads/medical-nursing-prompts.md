# Medical & Nursing Research

البحث الطبي والتمريضي: سؤال البحث، PubMed، تقييم الدراسات والتحقق من المراجع

Turn a course question into a reproducible search and a cautious evidence brief. Practice with original nursing education sources and an explicitly illustrative statistics example.

## Frame the question and decide what counts

Worked case: simulation in prelicensure nursing education. Use this guided example for a proposal or practice evidence brief.

1. P: prelicensure nursing students. I: a structured simulation-based educational program. C: conventional instruction or clinical education as defined in each trial. O: objectively assessed performance or knowledge; track self-confidence separately. T: intervention end for the primary question, with later outcomes reported separately.
2. Ask: Among prelicensure nursing students, how does simulation-based education compared with conventional instruction or clinical education affect objectively measured learning at the end of the intervention?
3. Include peer-reviewed comparative studies on prelicensure nursing students with a separable cohort and objective outcome. Flag mixed populations without separable results, descriptive articles and non-education exposures. Keep relevant reviews and guidance as context.
4. A broad comparator helps discover evidence. Record conventional classroom teaching and supervised clinical placement as separate comparator types before synthesis.

[PubMed search guide](https://pubmed.ncbi.nlm.nih.gov/help/)

Try: [Develop PICO and PICOT](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-picot), [Draft inclusion and exclusion criteria](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-eligibility), [Assess research project feasibility](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-feasibility)

## Build and test the PubMed search

The teaching publication window is 2014–2024 inclusive. On 2026-11-28, NLM E-utilities returned 3,016 PubMed records for the displayed broad query and confirmed PMID 39360862 in a targeted check. The public web page challenged the automated client. Run and log your own query; indexing and counts can change.

1. Check the controlled terms in NLM MeSH. OR joins synonyms and related headings in each concept block; AND joins the nursing population and simulation blocks. Title/Abstract terms improve coverage of differently indexed records.
2. Run the query in PubMed, open Advanced Search Details and inspect translation and warnings. Record publication period, exact query and access. Try the two seed records by PMID or DOI if they are missing; note any query amendment.
3. Search a suitable review collection and use citation chaining from verified papers when appropriate. Apply each database’s own syntax. Save the search log separately from results exported for screening.
4. The broad pilot count is a search result, not an eligible study count. Record the narrower query or exclusions you would apply before screening, and document any changes.

~~~text
("Students, Nursing"[MeSH Terms] OR "nursing student"[Title/Abstract] OR "nursing students"[Title/Abstract])
AND ("Simulation Training"[MeSH Terms] OR "High Fidelity Simulation Training"[MeSH Terms] OR simulat*[Title/Abstract])
AND 2014/01/01:2024/12/31[Date - Publication]
~~~

[Run query in PubMed](https://pubmed.ncbi.nlm.nih.gov/?term=%28%22Students%2C+Nursing%22%5BMeSH+Terms%5D+OR+%22nursing+student%22%5BTitle%2FAbstract%5D+OR+%22nursing+students%22%5BTitle%2FAbstract%5D%29+AND+%28%22Simulation+Training%22%5BMeSH+Terms%5D+OR+%22High+Fidelity+Simulation+Training%22%5BMeSH+Terms%5D+OR+simulat%2A%5BTitle%2FAbstract%5D%29+AND+2014%2F01%2F01%3A2024%2F12%2F31%5BDate+-+Publication%5D)

[Students, Nursing MeSH](https://www.ncbi.nlm.nih.gov/mesh/D013338)

[High Fidelity Simulation Training MeSH](https://www.ncbi.nlm.nih.gov/mesh/2016340)

Try: [Draft a testable PubMed Boolean query](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-boolean), [Verify MeSH headings and free-text terms](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-mesh), [Plan a reproducible literature search](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-strategy)

## Select and extract two real records

These two verified records were chosen to teach screening and extraction. The PubMed seed was confirmed by re-running its identifier within the pilot query. The NCSBN trial was located independently through its original report.

1. Peng and Wu (2024), PMID 39360862, DOI 10.1097/JNR.0000000000000631. Randomized single-blind study, 84 students, 41 telesimulation and 43 in-person traditional teaching. The abstract reports pre/post assessment and improvements on selected learning and confidence outcomes. Use the abstract-only extraction example without inferring unreported magnitude or timing.
2. Hayden and colleagues (2014), DOI 10.1016/S2155-8256(15)30062-4. Randomized longitudinal three-arm study at ten US prelicensure nursing programs. The groups used standard clinical education (up to 10% simulation), 25% replacement, or 50% replacement. 666 students completed requirements at graduation. The original report presents outcomes for clinical competency, knowledge and licensure and follow-up. Copy the outcome-specific denominator before recording an estimate.
3. Log why these two records can be discussed in one review while having distinct intervention and comparator definitions. For a fictional eligibility edge case, place an abstract with an unspecified comparator in “unclear” and request full text. Exclude a simulator usability study with no eligible learning outcome under the predeclared criterion.
4. Check titles, author order, year, DOI/PMID and publication venue from the original records before citing. Prefer the DOI or publisher/biomedical index permalink over a generated citation.

[Peng and Wu original abstract](https://pubmed.ncbi.nlm.nih.gov/39360862/)

[Peng and Wu DOI](https://doi.org/10.1097/JNR.0000000000000631)

[Hayden et al. original report](https://www.ncsbn.org/public-files/JNR_Simulation_Supplement.pdf)

[Hayden et al. DOI](https://doi.org/10.1016/S2155-8256(15)30062-4)

Try: [Assist with abstract screening](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-screen), [Extract study evidence with traceability](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-extract), [Verify a literature reference list](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-references)

## Appraise and interpret the numbers

Use the original report or protocol for a full appraisal. These classroom notes are provisional.

1. Compare random allocation with random sampling. For randomized studies consider allocation concealment, deviations from assigned interventions, missing results, outcome measurement and selective reporting. In the telesimulation abstract check who was blinded and whether the answer requires full text. For the curriculum study verify participant flow and the outcome-specific denominator.
2. Illustrative statistics exercise, not a study result: group A minus group B is +3 points on a 0–100 assessment, 95% confidence interval −1 to +7 points. The data under the model are compatible with a small decrease through a modest increase. The interval includes zero; this does not demonstrate equivalence. Discuss meaningful change and check whether the estimate is adjusted.
3. A sample size or p value alone does not tell you practical importance. Verify direction, comparator, scale, time point, confidence interval or other uncertainty, assumptions and missing data. Record funding and competing interests when available and look for protocol changes.

[Cochrane Handbook](https://www.cochrane.org/handbook)

[RoB 2 guidance](https://www.riskofbias.info/welcome/rob-2-0-tool)

Try: [Explain a study's methodology](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-methodology), [Critically appraise one study](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-appraise), [Identify potential risk-of-bias domains](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-bias), [Interpret statistical results carefully](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-stats)

## Synthesize and write a cautious conclusion

Use a narrative comparison where interventions, outcomes and timepoints meaningfully differ.

1. The single-program telesimulation trial compares a particular online teaching package with traditional instruction. The multi-program NCSBN study compares differing proportions of simulation in a curriculum. Do not combine the estimates into one number or attribute differences to a single component.
2. Suggested conclusion: These studies illustrate different ways of studying simulation in prelicensure education. Results refer to the tested programs and outcomes; they do not establish a general benefit across all simulation formats or settings. A focused follow-up could compare measures of retained performance at a common follow-up time.
3. Keep a short evidence brief with one paragraph of agreement, one on differences, one on uncertainty and a targeted question. For a proposal, turn the evidence gap into a feasible study design and seek supervisor approval. For a formal review, use an independently reviewed protocol and reproducible methods.

[PRISMA guidance](https://www.prisma-statement.org/)

[WHO health-research ethics and oversight](https://www.who.int/publications/i/item/9789240124073)

Try: [Compare studies with different methods](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-compare), [Assess confidence in a body of evidence](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-certainty), [Identify a defensible research gap](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-gaps), [Write a bounded research conclusion](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-conclusion), [Outline a research proposal](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-proposal)

## Choose the right research tool

Open and verify the original evidence even when a discovery tool supplies a summary.

1. PubMed is a free biomedical index; records may link to full text. Google Scholar is a broad discovery index and publisher access varies. Cochrane Library offers reviews and trial records; its public summaries and institutional access differ. Semantic Scholar is another discovery index with optional library features.
2. Perplexity offers web discovery and linked sources. Consensus and Elicit can help discover or compare relevant literature, subject to index coverage and plan limits. Record actual access and open originals. ResearchRabbit and Connected Papers use seed records for discovery; a graph is not exhaustive.
3. Gemini Notebook can interrogate authorized uploaded sources. ChatGPT, Gemini and Perplexity research modes can draft a synthesis on sources they can access. Record the tool, date, sources and whether you personally verified each pivotal claim. Check signs of institution-only access and use public alternatives.

[Research and verification toolkit](https://get-edtech-ai-learning-hub.vercel.app/#tools?category=Research%20%26%20Verify)

[Cochrane evidence](https://www.cochrane.org/evidence)

Try: [Plan a literature review](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-review-plan), [Draft a systematic review protocol](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-protocol), [Analyze a fictional educational patient case](https://get-edtech-ai-learning-hub.vercel.app/#prompt/med-fictional-case)

## Practice files

[Worked example and search strategy (Markdown)](../materials/nursing-evidence-worked-example.md)

[Editable evidence worksheet (Markdown)](../materials/nursing-research-worksheet.md)

## Prompt collection

### Discover a feasible research topic

استكشف موضوعات قابلة للبحث وحدد البيانات والمهارات المطلوبة لكل موضوع.

Choose a graduation project within one semester.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, COURSE THEME AND AVAILABLE DATA

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Generate five answerable topics from [COURSE THEME AND AVAILABLE DATA]. For each distinguish an educational question from clinical decision making and note data access, ethics and supervision needs.
Structured output: Ranked topics; population/access; outcome; evidence source; feasibility estimate; next check.
Independent verification: Confirm institutional limits and look up two traceable starter records before ranking by evidence availability.
Follow-up: Turn the best two topics into neutral questions.

~~~

**Expected output:** Ranked topics; population/access; outcome; evidence source; feasibility estimate; next check.

**Verify:** Confirm institutional limits and look up two traceable starter records before ranking by evidence availability.

**Example:** A feasible study asks about simulation confidence in one eligible cohort.

**Common mistake:** Choosing a topic that requires unauthorized records.

**Try next:** Turn the best two topics into neutral questions.

### Refine a research question

ضيّق سؤال البحث وحدد الفئة والنتيجة القابلة للقياس دون افتراض وجود تأثير.

Convert a broad interest in nursing simulation into a focused question.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Identify ambiguity and propose two neutral questions with different feasible study designs. Compare tradeoffs and clarify the unit of analysis.
Structured output: Original question; ambiguities; two refined questions; design and outcome for each; preferred option and rationale.
Independent verification: Have a supervisor check feasibility and compare the outcome wording with validated instruments where appropriate.
Follow-up: Make a PICOT version of the strongest question.

~~~

**Expected output:** Original question; ambiguities; two refined questions; design and outcome for each; preferred option and rationale.

**Verify:** Have a supervisor check feasibility and compare the outcome wording with validated instruments where appropriate.

**Example:** A question compares two teaching formats and specifies an assessment time.

**Common mistake:** Using effectiveness language without an appropriate comparison.

**Try next:** Make a PICOT version of the strongest question.

### Develop PICO and PICOT

حوّل الموضوع إلى عناصر السكان والتدخل والمقارنة والنتيجة والزمن وحدد ما يلزم توضيحه.

Specify high-fidelity simulation versus conventional instruction for prelicensure students.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Generate a PICO table and a PICOT sentence. Distinguish comparator actually used in a study from intended comparator for a project. Propose primary and secondary outcomes and identify measurement windows.
Structured output: P/I/C/O/T rows; one neutral question; operational definitions; ambiguities; alternative framework if needed.
Independent verification: Check that each element can be independently screened and that follow-up is justified.
Follow-up: Build a broad query using the main concepts first.

~~~

**Expected output:** P/I/C/O/T rows; one neutral question; operational definitions; ambiguities; alternative framework if needed.

**Verify:** Check that each element can be independently screened and that follow-up is justified.

**Example:** P prelicensure students; I simulation; C conventional class; O OSCE; T end of module.

**Common mistake:** Adding every outcome as a mandatory search term.

**Try next:** Build a broad query using the main concepts first.

### Plan a reproducible literature search

اكتب خطة بحث توثق قواعد البيانات ومرادفات المصطلحات والتواريخ وحدود التغطية.

Prepare the search section of a literature review.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Map concept blocks, choose named databases and complementary sources, and propose broader/narrower variants. Set a date, publication window, language rationale, citation chasing and search log fields.
Structured output: Database plan; concept blocks; query drafts; date/filter protocol; validation plan; limitations.
Independent verification: Run each query in its native database, confirm a relevant seed record and log the actual result count manually.
Follow-up: Prepare a log entry template for the initial run and amendments.

~~~

**Expected output:** Database plan; concept blocks; query drafts; date/filter protocol; validation plan; limitations.

**Verify:** Run each query in its native database, confirm a relevant seed record and log the actual result count manually.

**Example:** PubMed search plus citation chaining and a review collection check.

**Common mistake:** Copying PubMed field syntax verbatim into another database.

**Try next:** Prepare a log entry template for the initial run and amendments.

### Draft a testable PubMed Boolean query

ابنِ استعلام PubMed باستخدام OR للمرادفات وAND للمفاهيم وراجع ترجمة البحث.

Build a nursing simulation search students can rerun.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: For each concept combine verified subject headings where applicable and title/abstract synonyms. Use parentheses and field tags. Provide broad and narrow versions and explain the effect of adding outcome and date filters.
Structured output: Concept table; two paste-ready queries; tag explanations; validation steps; manual query log.
Independent verification: Open PubMed Advanced Search Details, check translation, verify MeSH and test against a known relevant PMID.
Follow-up: Suggest one query change if my known seed paper is missed.

~~~

**Expected output:** Concept table; two paste-ready queries; tag explanations; validation steps; manual query log.

**Verify:** Open PubMed Advanced Search Details, check translation, verify MeSH and test against a known relevant PMID.

**Example:** A Students, Nursing concept is combined with a Simulation Training concept using AND.

**Common mistake:** Adding restrictive outcomes too early or assuming taxonomy terms exist.

**Try next:** Suggest one query change if my known seed paper is missed.

### Verify MeSH headings and free-text terms

تحقق من مصطلحات MeSH الرسمية وأضف كلمات العنوان والملخص للمقالات غير المفهرسة بعد.

Find indexing vocabulary for prelicensure nursing education.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use official NLM MeSH records where accessible. For each candidate report exact descriptor, entry terms, scope, and broader/narrower options. Suggest separate title/abstract terms for newer or differently indexed records.
Structured output: Concept; confirmed descriptor and record link; synonyms; title/abstract terms; unverified suggestions.
Independent verification: Open the official MeSH entry and check descriptor spelling, scope and whether it fits the question.
Follow-up: Combine the verified headings and synonyms into PubMed syntax.

~~~

**Expected output:** Concept; confirmed descriptor and record link; synonyms; title/abstract terms; unverified suggestions.

**Verify:** Open the official MeSH entry and check descriptor spelling, scope and whether it fits the question.

**Example:** Students, Nursing is a descriptor; nursing student is also tried as free text.

**Common mistake:** Treating a plausible English phrase as an officially indexed descriptor.

**Try next:** Combine the verified headings and synonyms into PubMed syntax.

### Draft inclusion and exclusion criteria

حدد معايير إدراج واستبعاد قابلة للتطبيق واختبرها على حالات حدودية.

Prepare a screening guide for undergraduate simulation studies.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Translate question elements into operational inclusion rules for participants, design, intervention, comparator, outcomes, date and access. Create three ambiguous fictional abstracts and explain how to resolve them.
Structured output: Eligibility grid; examples; decision hierarchy; exclusion reason codebook; escalation cases.
Independent verification: Use two independent practice decisions and reconcile differences before screening real records.
Follow-up: Turn these rules into a screening form.

~~~

**Expected output:** Eligibility grid; examples; decision hierarchy; exclusion reason codebook; escalation cases.

**Verify:** Use two independent practice decisions and reconcile differences before screening real records.

**Example:** Mixed nursing and allied health cohort → check whether nursing results are separable.

**Common mistake:** Changing rules after seeing outcomes without documenting an amendment.

**Try next:** Turn these rules into a screening form.

### Assess research project feasibility

قيّم إمكانية إنجاز المشروع وفق الوقت والمصادر والموافقة الأخلاقية والبيانات المتاحة.

Choose between a literature project and a small educational study.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Estimate what records, permissions, skills, supervision, recruitment or sample size input are needed. Offer scope reduction choices and a go/no-go checklist.
Structured output: Feasibility matrix; known and uncertain inputs; risk; smaller design; questions for supervisor.
Independent verification: Confirm all assumptions with the institution or supervisor. Keep ethics review and access unresolved until verified.
Follow-up: Draft a supervisor message asking about the top two feasibility constraints.

~~~

**Expected output:** Feasibility matrix; known and uncertain inputs; risk; smaller design; questions for supervisor.

**Verify:** Confirm all assumptions with the institution or supervisor. Keep ethics review and access unresolved until verified.

**Example:** A literature review may be feasible within eight weeks if database access is confirmed.

**Common mistake:** Assuming student recruitment, patient data access or ethics approval.

**Try next:** Draft a supervisor message asking about the top two feasibility constraints.

### Plan a literature review

خطط لمراجعة الأدبيات من سؤال البحث إلى البحث والاستخراج والتوليف مع حدود واضحة.

Organize a semester literature review.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Choose review purpose, outline themes, and plan search, screening, extraction, appraisal and narrative synthesis. Build concrete milestones.
Structured output: Review type rationale; milestone plan; sources and eligibility; draft structure; known limits.
Independent verification: Confirm review type and methods with your supervisor and keep a reproducible log.
Follow-up: Create an extraction worksheet for the planned themes.

~~~

**Expected output:** Review type rationale; milestone plan; sources and eligibility; draft structure; known limits.

**Verify:** Confirm review type and methods with your supervisor and keep a reproducible log.

**Example:** A narrative review uses a transparent search and thematic synthesis.

**Common mistake:** Calling a convenience sample of papers a systematic review.

**Try next:** Create an extraction worksheet for the planned themes.

### Draft a preliminary scoping exercise

ارسم خريطة أولية للأدلة باستخدام السكان والمفهوم والسياق مع توثيق حدود البحث.

Map uses of AI feedback in nursing education.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use Population–Concept–Context, draft search and selection steps, and chart evidence types and setting coverage. Distinguish an exploratory map from a formal scoping review.
Structured output: PCC; draft protocol; search log; charting form; topic map; knowledge gaps.
Independent verification: Check a suitable reporting extension, record actual coverage and flag inaccessible records.
Follow-up: Write three refinement questions for a future focused review.

~~~

**Expected output:** PCC; draft protocol; search log; charting form; topic map; knowledge gaps.

**Verify:** Check a suitable reporting extension, record actual coverage and flag inaccessible records.

**Example:** Chart simulator, setting and assessment type rather than pooling effects.

**Common mistake:** Inferring intervention efficacy from a descriptive map.

**Try next:** Write three refinement questions for a future focused review.

### Draft a systematic review protocol

صغ مسودة بروتوكول تحدد البحث والاختيار والاستخراج والتحيز قبل تنفيذ المراجعة.

Prepare a supervisor-reviewed review protocol.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use a suitable reporting checklist for protocols. Include eligibility, database-specific search plans, review team roles, calibrated independent screening, conflicts, extraction, bias tools, synthesis and amendments. Leave registration as a decision.
Structured output: Protocol draft; search appendix; extraction plan; synthesis conditions; unresolved decisions.
Independent verification: Compare against PRISMA-P and relevant methods guidance, then obtain expert review.
Follow-up: Create a pre-search approval checklist.

~~~

**Expected output:** Protocol draft; search appendix; extraction plan; synthesis conditions; unresolved decisions.

**Verify:** Compare against PRISMA-P and relevant methods guidance, then obtain expert review.

**Example:** Specify when clinical and methodological heterogeneity precludes pooling.

**Common mistake:** Inventing registration, reviewer sign-off or completed searches.

**Try next:** Create a pre-search approval checklist.

### Assist with abstract screening

صنف الملخصات حسب المعايير مع خيار غير واضح وسبب محدد لكل قرار أولي.

Practice triaging exported citation records.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, RECORDS AND ELIGIBILITY

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use [RECORDS AND ELIGIBILITY]. Mark include, exclude or unclear, quote the reason and request full text when a key field is missing. Treat decisions as suggestions for human review.
Structured output: Record ID; decision; criterion; evidence; confidence limits; full-text check.
Independent verification: Recheck all exclusions against the protocol and keep an audit trail for disagreements.
Follow-up: Summarize disagreements without changing the original decisions.

~~~

**Expected output:** Record ID; decision; criterion; evidence; confidence limits; full-text check.

**Verify:** Recheck all exclusions against the protocol and keep an audit trail for disagreements.

**Example:** Abstract does not name the comparator → unclear, retrieve full text.

**Common mistake:** Excluding an otherwise relevant paper because the abstract omits a detail.

**Try next:** Summarize disagreements without changing the original decisions.

### Compare studies with different methods

قارن الدراسات حسب العينة والتصميم والقياس والزمن قبل تفسير الاختلافات.

Compare two nursing education trials using different comparators.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Align populations, design, intervention, comparators, implementation, outcomes and follow-up before interpreting agreement. Compare effect measures only where meaning matches.
Structured output: Study matrix; comparability assessment; agreement/conflicts; reasons for caution.
Independent verification: Open methods and outcomes for each study, including units and timepoints.
Follow-up: Propose a structured narrative synthesis for the comparable outcomes.

~~~

**Expected output:** Study matrix; comparability assessment; agreement/conflicts; reasons for caution.

**Verify:** Open methods and outcomes for each study, including units and timepoints.

**Example:** OSCE and self-confidence are different outcomes and go in separate columns.

**Common mistake:** Interpreting differing endpoints as direct contradictions.

**Try next:** Propose a structured narrative synthesis for the comparable outcomes.

### Extract study evidence with traceability

استخرج خصائص الدراسة والنتائج الموثقة مع الصفحة والجدول وحالة الوصول.

Fill a data extraction table for a graduation project.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, EXTRACTION FIELDS AND STUDIES

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use [EXTRACTION FIELDS AND STUDIES]. Extract arms, denominators, scale, direction, follow-up, results and uncertainty only where verified. Record paper version and source location for each important field.
Structured output: Study citation; design; group n; intervention/comparator; outcome/time; result and CI; source location; access and unknowns.
Independent verification: Recheck extracted values in original tables, and distinguish participants randomized from analyzed.
Follow-up: Audit the three values most likely to be misread.

~~~

**Expected output:** Study citation; design; group n; intervention/comparator; outcome/time; result and CI; source location; access and unknowns.

**Verify:** Recheck extracted values in original tables, and distinguish participants randomized from analyzed.

**Example:** Sample size column records which denominator applies and why.

**Common mistake:** Moving a subgroup estimate into the overall results column.

**Try next:** Audit the three values most likely to be misread.

### Critically appraise one study

قيّم منهجية دراسة واحدة بأداة مناسبة واذكر موضع الدليل والأسئلة المفتوحة.

Review a randomized trial for a journal club.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Pick an appropriate study-design framework. Appraise allocation, deviations, missing data, measurement and reporting where they apply. Discuss applicability separately.
Structured output: Design; appraisal framework; domain evidence; concerns; applicability; queries; provisional conclusion.
Independent verification: Verify the protocol and full-text methods before rating unclear domains.
Follow-up: Identify what extra methods information might change your view.

~~~

**Expected output:** Design; appraisal framework; domain evidence; concerns; applicability; queries; provisional conclusion.

**Verify:** Verify the protocol and full-text methods before rating unclear domains.

**Example:** Allocation concealment not described in abstract → unresolved, request methods.

**Common mistake:** Confusing an educational appraisal with an expert certification.

**Try next:** Identify what extra methods information might change your view.

### Explain a study's methodology

اشرح تصميم الدراسة وخطواتها وكيف ترتبط بسؤال البحث دون تجاوز النص المنشور.

Understand recruitment, randomization and follow-up in a study.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Describe the flow from question to recruitment, assignment, measurement, analysis and inference. Distinguish reported methods from reasonable interpretations. Add a plain-language explanation.
Structured output: Study flow; technical terms; strengths; limitations; supported inference; questions to check.
Independent verification: Trace each step to the methods or protocol and mark missing items.
Follow-up: Explain why random allocation and random sampling answer different questions.

~~~

**Expected output:** Study flow; technical terms; strengths; limitations; supported inference; questions to check.

**Verify:** Trace each step to the methods or protocol and mark missing items.

**Example:** A trial randomizes students within sites, then measures outcomes at a fixed time.

**Common mistake:** Assuming random sampling because the intervention was randomized.

**Try next:** Explain why random allocation and random sampling answer different questions.

### Classify a study design

صنّف تصميم الدراسة من قسم المنهجية وحدد ما يمكن استنتاجه من هذا التصميم.

Classify randomized, observational, qualitative or review designs.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Check intervention assignment, comparison, temporality and unit of analysis. Describe plausible alternatives when the design is unclear and its implications for interpretation.
Structured output: One design label; supporting method excerpts; alternatives; permissible inference; missing details.
Independent verification: Use the methods and protocol, not a label in the title alone.
Follow-up: Suggest a design better aligned with my research question.

~~~

**Expected output:** One design label; supporting method excerpts; alternatives; permissible inference; missing details.

**Verify:** Use the methods and protocol, not a label in the title alone.

**Example:** A pre/post comparison without random allocation does not establish a randomized design.

**Common mistake:** Assuming correlation proves direction or cause.

**Try next:** Suggest a design better aligned with my research question.

### Identify potential risk-of-bias domains

حدّد مصادر الانحياز المحتملة حسب التصميم وافصل المخاوف عن الأحكام المؤكدة.

Inspect a trial or observational intervention study.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use the relevant design-specific tool, such as RoB 2 for randomized trials or ROBINS-I for a suitable nonrandomized intervention study. Identify domain signals and quote evidence, label unresolved areas.
Structured output: Framework rationale; outcome; domain table; source evidence; direction if supportable; open questions.
Independent verification: Check official guidance and the protocol. Separate study limitations from certainty across a body of evidence.
Follow-up: List evidence needed before a human reviewer can decide each unresolved domain.

~~~

**Expected output:** Framework rationale; outcome; domain table; source evidence; direction if supportable; open questions.

**Verify:** Check official guidance and the protocol. Separate study limitations from certainty across a body of evidence.

**Example:** Differential loss to follow-up may influence an estimate; direction may be unknown.

**Common mistake:** Turning a short checklist into a formal risk-of-bias result.

**Try next:** List evidence needed before a human reviewer can decide each unresolved domain.

### Assess confidence in a body of evidence

ناقش اليقين لكل نتيجة مع أسباب التحيز وعدم الاتساق وعدم الدقة دون إصدار اعتماد رسمي.

Interpret a small collection of studies with different results.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Evaluate design and relevant domains such as risk of bias, inconsistency, indirectness, imprecision and publication bias. If using GRADE as a learning aid, reason by outcome and avoid formal ratings without required evidence.
Structured output: Outcome table; body of evidence; domain concerns; directional interpretation; unanswered issues.
Independent verification: Check the underlying review and methods; justify each judgment with evidence.
Follow-up: Explain which new evidence would reduce uncertainty for the priority outcome.

~~~

**Expected output:** Outcome table; body of evidence; domain concerns; directional interpretation; unanswered issues.

**Verify:** Check the underlying review and methods; justify each judgment with evidence.

**Example:** One outcome has wide intervals and indirect measurement, limiting interpretation.

**Common mistake:** Equating a large sample or low p value with high certainty.

**Try next:** Explain which new evidence would reduce uncertainty for the priority outcome.

### Identify a defensible research gap

استخرج فجوة محددة من حدود الأدلة لا من غياب نتيجة في أداة واحدة.

Find a graduation project idea after reading several studies.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Separate missing population, outcome, follow-up, measurement and contextual evidence. Mark gaps as provisional and identify the searched scope.
Structured output: Gap candidates; traceable supporting studies; gap type; check strategy; feasibility.
Independent verification: Run independent search variants and compare recent reviews before claiming novelty.
Follow-up: Draft a search to test whether this gap persists.

~~~

**Expected output:** Gap candidates; traceable supporting studies; gap type; check strategy; feasibility.

**Verify:** Run independent search variants and compare recent reviews before claiming novelty.

**Example:** Available studies measure immediate performance but leave long-term retention unclear in this sample.

**Common mistake:** Claiming no research exists after one limited search.

**Try next:** Draft a search to test whether this gap persists.

### Interpret statistical results carefully

فسر حجم الأثر وفاصل الثقة والدلالة ووحدات القياس دون المبالغة في الاستنتاج.

Read an effect estimate in a nursing education paper.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, EXACT ESTIMATE, UNITS, CI, P VALUE, DENOMINATORS, MODEL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use [EXACT ESTIMATE, UNITS, CI, P VALUE, DENOMINATORS, MODEL]. Explain magnitude, direction, comparator, uncertainty, timepoint and practical relevance separately. Distinguish adjusted and unadjusted estimates.
Structured output: Measure and scale; plain-language explanation; CI interpretation; limitations; what cannot be concluded.
Independent verification: Check numbers in the original table and clarify null value, analysis population and what the CI does not imply.
Follow-up: Write a cautious two-sentence interpretation for this exact outcome.

~~~

**Expected output:** Measure and scale; plain-language explanation; CI interpretation; limitations; what cannot be concluded.

**Verify:** Check numbers in the original table and clarify null value, analysis population and what the CI does not imply.

**Example:** A mean difference of 3 points with a wide interval is uncertain in magnitude; example values must be labeled illustrative.

**Common mistake:** Reading P greater than 0.05 as proof of equivalence or a CI as an individual prediction interval.

**Try next:** Write a cautious two-sentence interpretation for this exact outcome.

### Outline a research proposal

ابنِ هيكل مقترح بحث مع أقسام المنهجية والجدول والاعتبارات الأخلاقية دون اختلاق نتائج.

Prepare a graduation proposal outline for supervisor feedback.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Draft background, gap, question, design, feasibility, ethics, data plan, timeline and expected contribution. Flag missing decisions and avoid implying completed research.
Structured output: Ordered outline; evidence placeholders; constraints; timeline; supervisor questions.
Independent verification: Check claims against original papers and align with institutional requirements.
Follow-up: Turn unresolved decisions into a supervisor meeting agenda.

~~~

**Expected output:** Ordered outline; evidence placeholders; constraints; timeline; supervisor questions.

**Verify:** Check claims against original papers and align with institutional requirements.

**Example:** A proposal section separates intended data collection from confirmed access.

**Common mistake:** Writing a results section for research that has not been conducted.

**Try next:** Turn unresolved decisions into a supervisor meeting agenda.

### Draft a traceable background section

رتّب خلفية البحث من المشكلة إلى الفجوة مع إحالة إلى المراجع الأصلية لكل ادعاء.

Plan a background in a nursing education assignment.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Build paragraphs moving from context to significance, definitions, prior evidence and gap. Cite only provided or independently verified records and label missing evidence.
Structured output: Paragraph function; claim; supporting record; limitation; transition; open evidence need.
Independent verification: Open each original record, check population and remove unsupported prevalence or efficacy claims.
Follow-up: Mark the sentences needing stronger evidence before drafting.

~~~

**Expected output:** Paragraph function; claim; supporting record; limitation; transition; open evidence need.

**Verify:** Open each original record, check population and remove unsupported prevalence or efficacy claims.

**Example:** One paragraph identifies scope and one explains an unresolved outcome.

**Common mistake:** Citing a policy recommendation as measured efficacy.

**Try next:** Mark the sentences needing stronger evidence before drafting.

### Structure a literature review

نظم مراجعة الأدبيات بحسب الموضوعات والتصاميم والنتائج المتقاربة بدلاً من سرد المقالات فقط.

Turn an extraction table into a coherent literature review.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Group verified studies by question, methods and comparable outcomes. Outline synthesis, disagreements and gaps. Preserve citations and avoid overclaiming consistency.
Structured output: Theme outline; included sources; comparator table; conflict notes; limitation transitions.
Independent verification: Check every summary against the extracted data, correcting any missing denominators.
Follow-up: Draft a topic sentence that accurately reflects mixed evidence.

~~~

**Expected output:** Theme outline; included sources; comparator table; conflict notes; limitation transitions.

**Verify:** Check every summary against the extracted data, correcting any missing denominators.

**Example:** One theme contrasts immediate assessment with longer-term retention.

**Common mistake:** Summarizing paper by paper without synthesis.

**Try next:** Draft a topic sentence that accurately reflects mixed evidence.

### Paraphrase academic evidence with citations

أعد صياغة فكرة موثقة مع الحفاظ على النطاق والقيود والإحالة إلى الأصل.

Rewrite a source passage in a student's voice.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, AUTHORIZED PASSAGE AND VERIFIED REFERENCE

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use [AUTHORIZED PASSAGE AND VERIFIED REFERENCE]. Explain the original claim, rewrite in distinct wording, preserve qualifiers, and label any extension separately.
Structured output: Original claim summary; paraphrase; citation; what changed; uncertainty flags.
Independent verification: Read both side by side and check units, population and causal wording.
Follow-up: Give feedback on my own paraphrase before suggesting an alternative.

~~~

**Expected output:** Original claim summary; paraphrase; citation; what changed; uncertainty flags.

**Verify:** Read both side by side and check units, population and causal wording.

**Example:** A cautious association remains an association after rewriting.

**Common mistake:** Changing every word while copying structure or altering meaning.

**Try next:** Give feedback on my own paraphrase before suggesting an alternative.

### Outline a study discussion

جهز مناقشة تميّز النتائج عن التفسير وتقارنها بأدلة قابلة للتحقق.

Organize a discussion based on verified results.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, VERIFIED RESULTS AND PAPERS

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use only [VERIFIED RESULTS AND PAPERS]. Outline findings, plausible interpretations, comparable evidence, alternative explanations, limitations and future work.
Structured output: Findings; interpretation hypotheses; evidence comparisons; limitations; implications within scope.
Independent verification: Check each assertion against results and methods and label post hoc explanations.
Follow-up: Identify two alternative explanations and evidence needed to test each.

~~~

**Expected output:** Findings; interpretation hypotheses; evidence comparisons; limitations; implications within scope.

**Verify:** Check each assertion against results and methods and label post hoc explanations.

**Example:** Different intervention duration may explain conflicting results, but remains a hypothesis.

**Common mistake:** Introducing unreported results in the discussion.

**Try next:** Identify two alternative explanations and evidence needed to test each.

### Write a defensible limitations section

اكتب قيوداً مرتبطة بالتصميم والقياس والعينة وحدد اتجاه الأثر إن أمكن فقط.

Explain limitations in a project report.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Identify concrete limitations by recruitment, measurement, design, missing data and generalizability. Explain which outcomes they affect and how. Mention unknown direction when uncertain.
Structured output: Limitation; source basis; effect on inference; mitigation; residual issue.
Independent verification: Link each item to reported methods and omit generic filler not present in the study.
Follow-up: Prioritize the most material limitations for my conclusion.

~~~

**Expected output:** Limitation; source basis; effect on inference; mitigation; residual issue.

**Verify:** Link each item to reported methods and omit generic filler not present in the study.

**Example:** Single-site recruitment limits how far findings can be generalized.

**Common mistake:** Claiming a limitation biases results in a direction without evidence.

**Try next:** Prioritize the most material limitations for my conclusion.

### Write a bounded research conclusion

لخص ما تدعمه الأدلة وما يبقى غير مؤكد من دون تعميم أو توصية علاجية.

Finish a literature report or evidence brief.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Trace the study question to verified findings and their limits. Distinguish what is supported, whether inference is causal, where results apply and what remains uncertain.
Structured output: One concise conclusion; evidence basis; limitation; targeted follow-up question.
Independent verification: Check every conclusion against study design, setting and outcome time.
Follow-up: Make a one-slide version while preserving the uncertainty.

~~~

**Expected output:** One concise conclusion; evidence basis; limitation; targeted follow-up question.

**Verify:** Check every conclusion against study design, setting and outcome time.

**Example:** Immediate test performance improved in these conditions; retention is unresolved.

**Common mistake:** Universal conclusions from a single institution or intervention.

**Try next:** Make a one-slide version while preserving the uncertainty.

### Prepare a research presentation

اعرض البحث في شرائح زمنية مع نتائج موثقة وحدود واضحة وإجابات لمناقشة اللجنة.

Prepare a five-minute graduation project update.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Build slides for context, question, method, verified results or current status, limitations and next steps. Identify original citations and likely examiner questions.
Structured output: Timed slide plan; one point per slide; citation notes; speaker cues; questions.
Independent verification: Verify every figure and reference, then rehearse within the time limit.
Follow-up: Ask five panel questions without showing the answers yet.

~~~

**Expected output:** Timed slide plan; one point per slide; citation notes; speaker cues; questions.

**Verify:** Verify every figure and reference, then rehearse within the time limit.

**Example:** One methods slide names sample, design and measurement; no invented results.

**Common mistake:** Showing a visually persuasive graph without units or denominator.

**Try next:** Ask five panel questions without showing the answers yet.

### Verify a literature reference list

تحقق من بيانات المرجع ومعرفه من الناشر أو PubMed وصنّف المراجع غير المؤكدة.

Check an AI-suggested reference list before submission.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Resolve each citation by exact title, author, year and identifier at a publisher or index. Check correction, retraction, and duplicate status when available. Connect each reference to the claim it is meant to support.
Structured output: Entered reference; confirmed record; DOI/PMID; access; status; claim fit; action.
Independent verification: Click each identifier manually and open original evidence. Flag mismatches for removal or correction.
Follow-up: Show only the sources that support the specific claim I marked.

~~~

**Expected output:** Entered reference; confirmed record; DOI/PMID; access; status; claim fit; action.

**Verify:** Click each identifier manually and open original evidence. Flag mismatches for removal or correction.

**Example:** A correct DOI resolves to a paper with a different population than claimed.

**Common mistake:** Accepting a valid DOI whose record doesn't match the citation.

**Try next:** Show only the sources that support the specific claim I marked.

### Frame an evidence-based nursing practice question

صغ سؤالاً تعليمياً عن ممارسة تمريضية وقارن نوع الدليل وحدود تطبيقه.

Prepare a classroom evidence-based practice discussion.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, NURSING PRACTICE TOPIC

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use an educational PICO about [NURSING PRACTICE TOPIC]. Identify high-quality reviews and primary studies where available. Separate research evidence, guidelines and contextual feasibility.
Structured output: Question; evidence types; verified summary; uncertainty; class discussion points.
Independent verification: Confirm publication and populations and ask how setting or resources affect applicability.
Follow-up: Propose two discussion questions about the applicability of the evidence.

~~~

**Expected output:** Question; evidence types; verified summary; uncertainty; class discussion points.

**Verify:** Confirm publication and populations and ask how setting or resources affect applicability.

**Example:** An educational discussion distinguishes measured adherence from patient outcomes.

**Common mistake:** Turning a classroom evidence brief into advice for a patient's care.

**Try next:** Propose two discussion questions about the applicability of the evidence.

### Evaluate nursing education research

حلل بحث التعليم التمريضي وميّز التعلم المقاس عن الرضا والثقة الذاتية.

Investigate feedback methods for prelicensure students.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Compare learning, self-confidence, assessment performance and retention as distinct outcomes. Describe educator workload and implementation context when reported.
Structured output: Evidence table by outcome; study designs; measured vs perceived outcomes; limits; gap.
Independent verification: Open each outcome instrument and verify when and how it was measured.
Follow-up: Recommend an outcome definition for a future educational project.

~~~

**Expected output:** Evidence table by outcome; study designs; measured vs perceived outcomes; limits; gap.

**Verify:** Open each outcome instrument and verify when and how it was measured.

**Example:** Confidence increased, but no objective skills outcome was reported.

**Common mistake:** Treating satisfaction as a proxy for competence.

**Try next:** Recommend an outcome definition for a future educational project.

### Plan a patient safety literature exercise

حلل أدلة سلامة المرضى تعليمياً مع فصل مؤشرات الإبلاغ عن معدلات وقوع الحوادث.

Study a published safety intervention in a class assignment.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Specify process and outcome measures separately. Consider denominator, reporting intensity, unit differences and co-interventions. Use only publicly available studies and fictional examples.
Structured output: Research question; measure definitions; evidence matrix; confounding concerns; cautious conclusion.
Independent verification: Check reporting denominator and distinguish increased reporting from increased harm.
Follow-up: Draft a follow-up question about measurement bias.

~~~

**Expected output:** Research question; measure definitions; evidence matrix; confounding concerns; cautious conclusion.

**Verify:** Check reporting denominator and distinguish increased reporting from increased harm.

**Example:** Near-miss reports rose after a reporting campaign; event occurrence remains uncertain.

**Common mistake:** Equating frequency of reports with true harm incidence.

**Try next:** Draft a follow-up question about measurement bias.

### Review infection prevention education evidence

راجع أدلة تعليم الوقاية من العدوى مع تحديد سياق الدراسة ومقاييس الالتزام والنتائج.

Evaluate published hand-hygiene education research in a classroom assignment.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Frame an educational question about training and reported adherence. Examine study setting, observer effects, measurement time and concurrent policies. Use published public data and keep patient information out.
Structured output: PICO or comparable framework; adherence measure; study matrix; bias concerns; research gaps.
Independent verification: Check authoritative guidance and original methods; distinguish guidance from measured effects.
Follow-up: Compare direct observation and self-report as study measurements.

~~~

**Expected output:** PICO or comparable framework; adherence measure; study matrix; bias concerns; research gaps.

**Verify:** Check authoritative guidance and original methods; distinguish guidance from measured effects.

**Example:** An audit of student adherence is a process measure with possible observer influence.

**Common mistake:** Generalizing a short training result into a clinical recommendation.

**Try next:** Compare direct observation and self-report as study measurements.

### Analyze nursing workload evidence

قارن طرق قياس عبء العمل التمريضي وافصل الارتباط عن التفسير السببي.

Read studies on nurse workload and educational indicators.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Map staffing, time, workload scales and outcome types. Address shift mix, acuity, setting and other plausible confounders as reported. Keep scope educational.
Structured output: Definitions; exposure and outcome matrix; adjusted results; confounders; applicability.
Independent verification: Check how staffing and workload were measured and which covariates were adjusted.
Follow-up: Draft a study question with a better operational workload measure.

~~~

**Expected output:** Definitions; exposure and outcome matrix; adjusted results; confounders; applicability.

**Verify:** Check how staffing and workload were measured and which covariates were adjusted.

**Example:** A model adjusts for unit type but leaves acuity unreported.

**Common mistake:** Taking an observational association as direct evidence of cause.

**Try next:** Draft a study question with a better operational workload measure.

### Research AI in nursing education

قيّم أدلة أدوات الذكاء الاصطناعي في التعليم التمريضي وحدد نوع الأداة والقياس والسياق.

Investigate AI tutors or feedback tools used in a nursing course.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Separate tool type, interaction design, academic integrity, accessible accommodations, performance measure and duration. Compare across evidence types and distinguish nursing cohorts from general education.
Structured output: Scope; study comparison; verified outcomes; fairness/privacy discussion; gaps.
Independent verification: Inspect actual study intervention and verify which outcomes belong to nursing students.
Follow-up: Prepare a narrowly scoped follow-up for Deep Research.

~~~

**Expected output:** Scope; study comparison; verified outcomes; fairness/privacy discussion; gaps.

**Verify:** Inspect actual study intervention and verify which outcomes belong to nursing students.

**Example:** A general university AI tutor trial is marked indirect for nursing-specific inference.

**Common mistake:** Treating every AI system as the same intervention.

**Try next:** Prepare a narrowly scoped follow-up for Deep Research.

### Evaluate clinical simulation studies

حلل دراسات المحاكاة حسب مستوى الواقعية والتقييم والتغذية الراجعة ومدة المتابعة.

Compare simulation methods for an undergraduate nursing project.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Distinguish type and fidelity, debriefing, control instruction, assessor blinding, validated measures and retention. Summarize evidence within its educational setting.
Structured output: Simulation design table; measured effect by outcome/time; bias flags; comparability limits.
Independent verification: Check original protocol and measurement instruments; separate high fidelity from scenario quality.
Follow-up: Draft two separate PICO questions for fidelity and debriefing.

~~~

**Expected output:** Simulation design table; measured effect by outcome/time; bias flags; comparability limits.

**Verify:** Check original protocol and measurement instruments; separate high fidelity from scenario quality.

**Example:** Two trials differ in both equipment and instructor feedback, limiting attribution.

**Common mistake:** Attributing an effect solely to fidelity when multiple features differ.

**Try next:** Draft two separate PICO questions for fidelity and debriefing.

### Analyze a fictional educational patient case

حلل حالة خيالية لغرض التعلم وافصل المشاهدات عن الاستنتاجات واربطها بالمحاضرة.

Apply course concepts to a simulated case in a seminar.

**Suitable tools:** ChatGPT, Gemini, PubMed (manual check)

**Required inputs:** TOPIC AND RESEARCH QUESTION, POPULATION, INTERVENTION OR EXPOSURE, COMPARATOR, OUTCOMES AND TIMEFRAME, PAPERS, SEARCH TERMS, OR DRAFT, YYYY-MM-DD AND START/END, ENGLISH, ARABIC, OR BILINGUAL, FICTIONAL CASE AND PERMITTED COURSE SOURCES

**Output language options:** English, Arabic, Bilingual

~~~text

Act as an evidence-based nursing, medicine, or health sciences research assistant for a university student.
    
My topic and question: [TOPIC AND RESEARCH QUESTION]. Population: [POPULATION]. Intervention or exposure: [INTERVENTION OR EXPOSURE]. Comparator: [COMPARATOR]. Outcomes and timeframe: [OUTCOMES AND TIMEFRAME]. Task input: [PAPERS, SEARCH TERMS, OR DRAFT]. Search date and publication window: [YYYY-MM-DD AND START/END]. Output language: [ENGLISH, ARABIC, OR BILINGUAL].

Ask about missing parameters that matter for this task. Use PICO/PICOT only where suitable; use a framework appropriate to the design otherwise. If no search was performed, say so. Name databases actually searched, exact queries, dates and limits. Produce a manual query when database access is unavailable. Prioritize traceable peer-reviewed primary studies and suitable reviews or authoritative guidelines. Distinguish evidence types, accessible full text, abstract only and inaccessible records. Check identifiers against original publisher, DOI or PubMed records; leave unavailable authors, numbers or identifiers blank. Link each factual claim to a traceable source.

For any study you analyze, record verified design, sample size, population, outcome, limitations, confounding or bias, uncertainty, conflicts in evidence, and any funding or competing interest declaration. Separate association from causation and explain what the design supports. Use design-appropriate appraisal as a learning aid. Avoid identifiable patient information and personalized diagnosis, medications or treatment. Describe AI-assisted scoping, appraisal and protocol outputs as educational drafts.
    
Task: Use [FICTIONAL CASE AND PERMITTED COURSE SOURCES]. Identify observations, plausible educational interpretations, missing details and relevant principles. Keep inference and evidence separate; give questions for reflection.
Structured output: Fictional-case label; observations; source-grounded reasoning; missing details; discussion questions.
Independent verification: Check each concept against the authorized source and remove any identifiers or clinical recommendations.
Follow-up: Create a transfer question that changes one fictional observation.

~~~

**Expected output:** Fictional-case label; observations; source-grounded reasoning; missing details; discussion questions.

**Verify:** Check each concept against the authorized source and remove any identifiers or clinical recommendations.

**Example:** A case observation illustrates a physiology concept; missing information stays unresolved.

**Common mistake:** Turning the fictional case into advice for an actual patient.

**Try next:** Create a transfer question that changes one fictional observation.
