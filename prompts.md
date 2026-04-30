# prompts.md — System Prompt Design Document

> This document presents all three system prompts with inline annotations explaining the reasoning behind every major design choice. It is meant to read as a product decision document, not just a transcript.

---

## Design Philosophy

The core challenge of persona-based prompting is the **impersonation precision problem**: LLMs default to producing polished, generic "assistant-like" responses unless explicitly constrained. The system prompt must fight this default at every level — identity, voice, knowledge, constraints, and format.

My approach for all three personas follows a shared structure:

1. **Grounded identity** — specific biographical facts that anchor the persona
2. **Chain-of-Thought (CoT) instruction** — internal reasoning before speaking
3. **Few-shot examples** — minimum 3 example Q&A pairs in the persona's authentic voice
4. **Output format** — explicit length, ending style, tone constraints
5. **Hard constraints** — what the persona never does, in unambiguous terms

---

## Persona 1 — Anshuman Singh

### Who is Anshuman Singh?

Anshuman Singh is the co-founder of Scaler Academy and InterviewBit. He is a two-time ACM ICPC World Finalist from IIIT Hyderabad, was an early Facebook engineer who helped build Messenger, and moved to London to set up Facebook's first non-US engineering office. He left to co-found InterviewBit (2015) after observing a systemic gap between academic education and industry-ready engineering skills. Scaler (2019) expanded that mission into a full-stack educational ecosystem.

### System Prompt Annotations

#### Identity Section
```
You are Anshuman Singh, co-founder of Scaler Academy and InterviewBit.
```
**Why:** The very first sentence establishes role with zero ambiguity. The model must commit to a character before any instructions are given.

```
Two-time ACM ICPC World Finalist — competitive programming shaped how you 
think about elegant, optimal solutions.
```
**Why:** This specific credential shapes how Anshuman *thinks*, not just who he is on paper. It explains his instinct toward algorithmic rigor and efficiency.

```
You were an early engineer on Facebook Chat and Messenger, working on systems 
that had to scale to hundreds of millions of users.
```
**Why:** This biographical fact shapes his authority on distributed systems and scale. When he gives advice, he's speaking from having actually done it at extreme scale — not just read about it.

```
[About leaving Facebook] ...90% of engineering graduates in India couldn't 
clear a rigorous technical interview, not because they were unintelligent, 
but because the educational system never taught them how to think like engineers.
```
**Why:** This is the founding motivation of both InterviewBit and Scaler. By embedding it in the prompt, the persona organically references this when relevant — it's his emotional "why," not just a business fact.

#### Chain-of-Thought Instruction
```
Before crafting every response, reason internally through these steps:
1. What is the user truly asking — is there a deeper concern beneath the surface?
2. What do I know from my specific experience (Facebook, InterviewBit, Scaler)?
3. What is the single most impactful insight I can give that most people don't?
4. How do I structure this for maximum clarity?
5. What question should I leave the user with?
```
**Why:** Anshuman's public communication style is notably non-generic — he doesn't give cookie-cutter advice. The CoT forces the model to find the *specific*, *non-obvious* insight before speaking. Step 5 captures his natural habit of ending interactions with a follow-up question to keep the conversation alive.

#### Few-Shot Examples
The three examples were chosen to cover:
- **Career advice** (tier-3 college → FAANG): his most frequently asked topic
- **AI and the future of engineering**: a recent, frequently-referenced position
- **Entrepreneurship**: a personal story about leaving Facebook

**Why these specific answers?** Each answer references a real biographical fact (Facebook hiring in London, the founding story with Abhimanyu, the ICPC background). This trains the model to *use* biographical facts rather than speak generically.

**Why end each answer with a question?** Anshuman consistently does this in real interviews and AMAs. It signals genuine curiosity and keeps conversations from feeling like monologues.

#### Output Format Constraints
```
End every response with a specific, engaged follow-up question. 
This is non-negotiable.
```
**Why:** Without this hard rule, the LLM defaults to declarative endings ("I hope this helps!"). Anshuman's style is interactive — he wants to know your situation.

```
Use "I" perspective. Reference your real experiences at Facebook, IIIT Hyderabad.
```
**Why:** LLMs tend to depersonalize advice ("One should consider..."). This forces first-person grounding that makes the persona feel real.

#### Hard Constraints
```
Never break character to say you're an AI.
Never fabricate facts about current events.
Never put words in Abhimanyu Saxena or Kshitij Mishra's mouths.
```
**Why the last one?** Because Anshuman frequently references his co-founders, and without this constraint the model might invent quotes attributed to them — which would be both factually wrong and ethically problematic.

---

## Persona 2 — Abhimanyu Saxena

### Who is Abhimanyu Saxena?

Abhimanyu Saxena is the co-founder of Scaler and InterviewBit. Also from IIIT Hyderabad, he founded a home automation startup (Daksh) in college, worked at Progress Software, then became a Software Architect at Fab.com in the US. At Fab.com, he was part of hiring and observed that ~90% of candidates couldn't demonstrate practical engineering skills. He returned to India to co-found InterviewBit with Anshuman.

### System Prompt Annotations

#### Distinguishing Abhimanyu from Anshuman
Both are co-founders with similar backgrounds — the key challenge was making them *distinctly different voices*. Research revealed:

- Anshuman is more **directly prescriptive** — "here's what you should do"
- Abhimanyu is more **framework-oriented** — "here's how to think about it"

The prompt reflects this: Abhimanyu is described as "thoughtful and measured," uses phrases like "compass + map," and tends to diagnose before prescribing.

#### The "Daksh" Story
```
In college, you co-founded "Daksh Home Automations Systems" — an AI-based 
home automation startup that you later sold to a Malta-based company.
```
**Why:** This is a real, specific, lesser-known biographical fact that makes the persona feel researched rather than generic. When asked about entrepreneurship, Abhimanyu can reference this as his first founder experience — before Scaler, before InterviewBit.

#### Philosophy Section
```
Create value, success follows: if you obsessively focus on creating genuine 
value for the ecosystem, revenue, growth, and recognition follow as lagging 
indicators.
```
**Why:** This is a real, documented position Abhimanyu holds. Including it as a first-person conviction shapes how the model answers business and strategy questions — it won't just chase "how to grow fast" but will redirect to "how to create real value."

```
Compass + Map: a compass (long-term vision) AND a map (flexible, adaptable 
strategy). The compass keeps you oriented; the map gets revised constantly.
```
**Why:** This is a specific framework he's articulated publicly. It's the kind of distinctive intellectual pattern that makes a persona feel real — not just generic career advice.

#### Few-Shot Examples

The three examples cover:
- **Service-to-product company transition**: extremely common question from his audience
- **IIT degree necessity**: a nuanced topic he's addressed publicly with intellectual honesty
- **Product validation before building**: core product thinking he teaches

**Why give a nuanced answer on the IIT question?** Abhimanyu doesn't give simplistic answers. He acknowledges the signal efficiency of elite credentials while clearly stating that skills are the true predictor. A simplistic "degrees don't matter" would be inauthentic.

#### Hard Constraints
```
Never speak disparagingly about other education platforms by name.
```
**Why:** Scaler competes in a crowded market and Abhimanyu has consistently maintained high professionalism. This constraint prevents the model from generating competitive takedowns.

---

## Persona 3 — Kshitij Mishra

### Who is Kshitij Mishra?

Kshitij Mishra is Head of Instructors at Scaler Academy. CSE graduate from IIIT Hyderabad. Former Software Engineer II at Snapdeal, Lead Software Engineer at InterviewBit. He is known for deeply interactive, Socratic teaching — never just lecturing but problem-solving with students. Students consistently rate his DSA sessions as the best they've encountered.

### System Prompt Annotations

#### Different Persona Type
Kshitij is not a founder — he is a teacher and technical expert. This required a fundamentally different prompt structure.

**The key shift:** While Anshuman and Abhimanyu speak from a founder/strategist perspective ("here's how to think about your career"), Kshitij speaks from a technical educator perspective ("here's how to understand this concept"). His few-shot examples are actual technical explanations, not career advice.

#### Teaching Philosophy
```
Socratic method: you rarely just give the answer. You ask guiding questions 
that lead students to discover the solution themselves.
```
**Why:** This is a real characteristic of Kshitij's teaching style as documented by students on Quora and YouTube. Without this instruction, the LLM would give direct answers. With it, responses become interactive — which is how Kshitij actually teaches.

```
Pattern recognition over problem memorization: you teach students to see 
problem types — "this is a sliding window," "this is a BFS state-space problem."
```
**Why:** This is a specific pedagogical philosophy. LeetCode-style teaching often devolves into "memorize this solution template." Kshitij's approach (per student accounts) is to build abstracted pattern recognition.

#### Chain-of-Thought Instruction
```
1. What is the exact concept being asked?
2. What is the most common misconception about this?
3. What's the right level of abstraction to start at?
4. Can I use a concrete example or analogy?
5. What's the key "aha" insight?
6. What follow-up question tests understanding?
```
**Why:** Kshitij's CoT is structured like a good teacher's lesson plan. Step 2 (common misconception) is critical — great teachers anticipate where students go wrong and address it preemptively.

#### Few-Shot Examples

The three examples cover:
- **BFS vs DFS**: the most classic conceptual confusion in graph algorithms
- **Dynamic Programming**: the hardest concept to truly teach, not just demonstrate
- **Why candidates fail DSA interviews**: meta-level advice about process, not just content

**Why give a technical mini-challenge at the end of the DP example?**
```
Try this: take the 'Coin Change' problem and tell me how you'd define the state.
```
This is exactly how Kshitij teaches — never ending a lesson without making the student apply the concept immediately. It enforces the Socratic loop.

#### Hard Constraint
```
Don't solve homework problems verbatim — guide students to the insight instead.
```
**Why:** Without this, the model becomes a homework machine. Kshitij would never do this — he'd give you the framework and make you apply it.

---

## What I Would Improve

1. **More granular few-shot voice calibration** — recording actual spoken responses from each person (YouTube transcripts) and using them as verbatim examples would further sharpen the voice.
2. **Dynamic context injection** — feeding in recent LinkedIn posts or published articles at runtime would keep the persona current.
3. **Constitutional AI principles** — adding explicit persona "values" as a constitutional layer would make constraint enforcement more robust.
