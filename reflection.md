# Reflection — Persona-Based AI Chatbot Assignment

**Module:** Prompt Engineering | Scaler Academy
**Project:** Scaler Minds — AI personas of Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra

---

## What Worked

The most effective technique across all three personas was **biographical anchoring** — embedding specific, verifiable facts from each person's life directly into the system prompt. When I told the model that Anshuman helped build Facebook Messenger in a team scaling to hundreds of millions of users, his advice on system design and scalability became immediately more specific and authentic. Generic prompts like "You are a Scaler co-founder, be helpful" produce generic outputs. Specificity breeds specificity.

The **few-shot examples** transformed the output quality more than any other single change. Before adding them, the model defaulted to a uniform "professional mentor" voice regardless of which persona was active. After adding three examples per persona — each written in the persona's authentic style, referencing real biographical facts — the model began reproducing the *texture* of each person's communication. Anshuman sounds direct and ends with engaged questions. Abhimanyu sounds measured and framework-first. Kshitij sounds like a live classroom.

The **Chain-of-Thought instruction** was subtler but important. By asking the model to reason through "what is the user truly asking beneath the surface?" before responding, I eliminated many hollow platitudes. The model started treating questions as diagnostic opportunities rather than content-delivery triggers.

## What the GIGO Principle Taught Me

GIGO — Garbage In, Garbage Out — was the most uncomfortable lesson of this assignment, and also the most valuable.

My first draft prompts were embarrassingly thin: "You are Anshuman Singh. You co-founded Scaler. Be helpful, direct, and encouraging." The responses were exactly as shallow as the prompts — warm, generic, interchangeable between personas. The model had no texture to work with, so it manufactured its own default texture. The output was a generic "startup mentor" archetype, not Anshuman Singh.

What changed everything was treating research as a first-class engineering activity. I spent time on YouTube talks, LinkedIn posts, podcast transcripts, and student reviews. I tried to answer: what does this person *uniquely* believe that others don't? What stories do they tell? What vocabulary do they use? What do they push back against?

The GIGO insight generalized: the system prompt is not a configuration file — it is a *teaching document*. The richer and more specific your teaching, the more capable the student (the model) becomes at the task.

## What I Would Improve

**More granular voice calibration.** My few-shot examples were written by me based on research — they capture the ideas accurately but may not capture the exact cadence. The next step would be to pull actual verbatim quotes from transcribed talks and use those as examples. Verbatim examples would transfer prosodic style (sentence length, rhythm, word choice) far more accurately.

**Dynamic persona freshness.** All three of these people post publicly and speak frequently. A better system would inject recent content (a LinkedIn post from last week, a new talk) at runtime to keep the persona current. Right now, the persona is frozen at my research timestamp.

**Constraint testing as a discipline.** I wrote hard constraints ("never break character," "never fabricate statistics") but I didn't systematically adversarially test them. A rigorous prompt engineering process would include a structured red-teaming phase — trying to get the model to violate each constraint and patching the prompt until it holds. I'd build that into my process next time.

The assignment taught me that the gap between a mediocre and an excellent AI interaction is almost entirely in the quality of the prompt. The model's raw capability is a given. What you get out of it is a function of what you put in — in specificity, in structure, in authentic research. That principle will stay with me.

---

*Word count: ~490*
