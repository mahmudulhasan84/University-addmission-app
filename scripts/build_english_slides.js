const fs = require('fs');

const englishModulesData = {
  mod_en_01: {
    title: "Noun Classification & Uncountable Noun Matrix",
    sub: "Proper, Common, Collective, Material, Abstract Nouns & Uncountable Traps",
    s1: {
      highlights: [
        "Core Types: Proper (specific names), Common (general class), Collective (group singular/plural), Material (substance), Abstract (quality, idea, state).",
        "Golden Uncountable Rule: Uncountable nouns cannot be counted with numbers, cannot be pluralized (never add -s/-es), cannot take 'a/an', and always take a singular verb.",
        "Crucial Admission List: Advice, Information, Furniture, Luggage, Baggage, Scenery, Poetry, Bread, Soap, Machinery, Homework, Traffic, Evidence."
      ],
      body: "In DU exams, 2 questions consistently test uncountable noun errors where examiners try to trick students by adding '-s' or using plural verbs."
    },
    s2: {
      highlights: [
        "Partitive Expressions (How to count uncountables):",
        "• 'A piece of advice' (NOT an advice)",
        "• 'A loaf / slice of bread' (NOT a bread)",
        "• 'A bar of soap' (NOT a soap)",
        "• 'An item / piece of furniture' (NOT a furniture)"
      ],
      facts: [
        { label: "Countable Quantifiers", value: "Many, Few, A few, Fewer, Number of" },
        { label: "Uncountable Quantifiers", value: "Much, Little, A little, Less, Amount of" }
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'The sceneries of Cox's Bazar are charming' is WRONG. Correct: 'The scenery of Cox's Bazar is charming.'",
        "Trap 2: 'Poetries' is wrong; say 'poems' or 'poetry'.",
        "Trap 3: 'Few' means almost none (negative); 'A few' means some (positive)."
      ],
      tips: "💡 Pro-Tip: News, Physics, Mathematics, Gallows, Innings look plural with -s, but are singular uncountable nouns!"
    },
    s4: {
      highlights: [
        "DU Most Repeated Past Questions on Nouns:",
        "• 'He gave me some good advice.' (NOT advices)",
        "• 'The cattle are grazing in the field.' (Cattle, People, Poultry, Police are ALWAYS plural!)",
        "• 'I need less water and fewer glasses.'"
      ]
    },
    q1: {
      q: "Which of the following sentences is grammatically correct?",
      opts: [
        "He gave me many valuable advices.",
        "The sceneries of the Kashmir valley are breathtaking.",
        "She bought two loaves of bread and a bar of soap.",
        "All the furnitures were damaged by rain."
      ],
      a: 2,
      exp: "'Bread' and 'Soap' are uncountable nouns. They are counted using partitives: 'two loaves of bread' and 'a bar of soap'. Advices, sceneries, and furnitures are incorrect forms."
    },
    q2: {
      q: "Identify the correct quantifier: 'There is _____ hope of his recovery because he is in a coma.'",
      opts: ["a few", "few", "little", "a little"],
      a: 2,
      exp: "'Hope' is uncountable. 'Little' denotes almost nothing (negative sense), which fits the grave situation of being in a coma."
    },
    q3: {
      q: "'The cattle _____ grazing in the field.' Choose the correct verb form:",
      opts: ["is", "are", "was", "has been"],
      a: 1,
      exp: "'Cattle' is a collective noun that is always plural in form and takes a plural verb ('are')."
    }
  },

  mod_en_02: {
    title: "Pronouns Masterclass: Antecedents & Relative Pronouns",
    sub: "The WHO vs WHOM Formula, Indefinite Pronoun Agreement & Case Orders",
    s1: {
      highlights: [
        "Core Types: Personal, Demonstrative (this/that), Relative (who/whom/which/that), Reflexive (myself), Indefinite (one, someone, each).",
        "Antecedent Agreement: A pronoun must agree in number, gender, and person with the noun it refers to (its antecedent).",
        "Order of Pronouns: For general matters: 2-3-1 (You, he and I). For admitting fault/crime: 1-2-3 (I, you and he)."
      ],
      body: "Mastering pronoun case and agreement is essential for acing DU sentence correction sections."
    },
    s2: {
      highlights: [
        "The Bulletproof WHO vs WHOM Test:",
        "• WHO = Subject Pronoun (followed directly by a verb). Test: Substitute with 'he/they'.",
        "• WHOM = Object Pronoun (followed by Subject + Verb). Test: Substitute with 'him/them'.",
        "Example 1: The boy WHO won the prize is my brother. (He won).",
        "Example 2: The man WHOM you met yesterday is a professor. (You met him)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'One should do his duty' is INCORRECT. Correct: 'One should do one's duty.'",
        "Trap 2: 'Each', 'Every', 'Everyone', 'Neither', 'Either' take SINGULAR pronouns (his/her, not their).",
        "Trap 3: Between you and I is WRONG! Prepositions take objective pronouns: 'Between you and me'."
      ],
      tips: "💡 Pro-Tip: After linking verbs (it is / it was), use subjective case: 'It was I who called you' (NOT me)."
    },
    s4: {
      highlights: [
        "DU High-Yield Pronoun Points:",
        "• 'Let you and him be witnesses.' (Let takes objective case: you and him).",
        "• 'Each of the girls has done her homework.'",
        "• 'Who do you think will win?' (Who is subject of 'will win', do you think is parenthetical)."
      ]
    },
    q1: {
      q: "Fill in the blank: 'The doctor _____ you recommended treated my illness successfully.'",
      opts: ["who", "whom", "whose", "which"],
      a: 1,
      exp: "You recommended 'him' (object of recommended), therefore the object pronoun 'whom' is required."
    },
    q2: {
      q: "Which of the following sentences has correct pronoun-antecedent agreement?",
      opts: [
        "One should be careful about his words.",
        "One should be careful about one's words.",
        "One should be careful about their words.",
        "One should be careful about someone's words."
      ],
      a: 1,
      exp: "The indefinite pronoun 'one' must be referred to by its possessive form 'one's', never 'his' or 'their'."
    },
    q3: {
      q: "'Between you and _____, there should be no secrets.' Choose the correct pronoun:",
      opts: ["I", "me", "my", "myself"],
      a: 1,
      exp: "'Between' is a preposition, and prepositions must be followed by the objective case pronoun ('me', not 'I')."
    }
  },

  mod_en_03: {
    title: "Verbs: Finite, Linking & Gerund vs Present Participle",
    sub: "Transitive/Intransitive, Linking Verb Adjectives & The 4 Gerund Tests",
    s1: {
      highlights: [
        "Finite Verb: Changes form with tense and subject person/number. Non-Finite: Gerund, Participle, Infinitive (does not change).",
        "Transitive: Takes an object (He bought a book). Intransitive: No object (He sleeps).",
        "Linking Verbs: Connect subject to subject complement. Always followed by an ADJECTIVE, not an adverb!"
      ],
      body: "Recognizing verb types is crucial for syntax and identifying parts of speech in admission tests."
    },
    s2: {
      highlights: [
        "List of Top Linking Verbs: Be, Seem, Appear, Look, Smell, Taste, Sound, Feel, Remain, Become.",
        "Examples: 'The rose smells sweet' (NOT sweetly); 'The food tastes delicious' (NOT deliciously).",
        "Gerund vs Present Participle 4-Step Test:",
        "1. Replacement by 'Something': If [V+ing] = 'something' -> GERUND (Walking is good -> Something is good).",
        "2. Continuous action in progress -> PARTICIPLE (I saw a flying bird = bird was flying)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'A rolling stone gathers no moss' -> 'Rolling' is a PARTICIPLE (modifying stone, stone is rolling).",
        "Trap 2: 'A reading room' -> 'Reading' is a GERUND (a room for the purpose of reading, the room is not reading!).",
        "Trap 3: Possessive before Gerund: 'I dislike his going there' (NOT him going)."
      ],
      tips: "💡 Formula: Compound noun denoting PURPOSE = Gerund (Walking stick = stick FOR walking)."
    },
    s4: {
      highlights: [
        "DU Repeated Verb Questions:",
        "• Verbs followed only by Gerund: avoid, enjoy, consider, mind, finish, deny, postpone, admit.",
        "• 'Would you mind opening the door?' (mind + Gerund).",
        "• 'Hearing the noise, the boy woke up' (Hearing = Participle)."
      ]
    },
    q1: {
      q: "In the sentence 'A rolling stone gathers no moss', what part of speech is 'rolling'?",
      opts: ["Gerund", "Present Participle", "Verbal Noun", "Adverb"],
      a: 1,
      exp: "'Rolling' modifies the noun 'stone' and denotes an ongoing action (the stone that rolls), so it functions as an adjective: a Present Participle."
    },
    q2: {
      q: "In the phrase 'a swimming pool', what is the grammatical status of 'swimming'?",
      opts: ["Present Participle", "Gerund", "Past Participle", "Finite Verb"],
      a: 1,
      exp: "The pool does not swim; it is a pool 'for the purpose of swimming'. When V-ing indicates purpose in a compound noun, it is a Gerund."
    },
    q3: {
      q: "Choose the correct sentence involving a linking verb:",
      opts: [
        "The soup tastes deliciously.",
        "The soup tastes delicious.",
        "The soup tastes with deliciousness.",
        "The soup is tasting delicious."
      ],
      a: 1,
      exp: "'Taste' is a sensory linking verb that takes an adjective complement ('delicious'), never an adverb ('deliciously')."
    }
  },

  mod_en_04: {
    title: "Tense Masterclass: The 'Since' Bridge & Time Signals",
    sub: "The Since Formulas, Past Perfect Sequencing & No Sooner Had Structures",
    s1: {
      highlights: [
        "Tense Signals: Just now, already, recently, yet (Present Perfect); Yesterday, ago, last year (Past Indefinite).",
        "The Great 'Since' Bridge Formulas:",
        "• Rule 1: Present Indefinite/Perfect + SINCE + Past Indefinite.",
        "  (It is / has been ten years since I met you.)",
        "• Rule 2: Past Indefinite + SINCE + Past Perfect.",
        "  (It was long since I had seen her.)"
      ],
      body: "Mastering sequence of tenses ensures that you never fall for the complex chronological traps common in DU questions."
    },
    s2: {
      highlights: [
        "Past Perfect Golden Prepositions:",
        "• Before: Past Perfect + BEFORE + Past Indefinite (The train had left before we reached).",
        "• After: Past Indefinite + AFTER + Past Perfect (The doctor came after the patient had died).",
        "Formula Mnemonic: 'Before-এর পূর্বে Had, After-এর পরে Had!'"
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'No sooner had ... than' (NOT when / then!). Scarcely/Hardly take 'when'.",
        "Trap 2: Universal truths never change to past tense in indirect speech: 'The teacher said that the earth moves around the sun.'",
        "Trap 3: By the time + Present -> Future Perfect (By next month, he will have completed his degree)."
      ],
      tips: "💡 Pro-Tip: 'Since' as a conjunction of time resets the clock: earlier clause is Present, later clause is Past!"
    },
    s4: {
      highlights: [
        "DU High-Frequency Tense Questions:",
        "• 'No sooner had I reached the station than the train left.'",
        "• 'Five years have passed since my father died.'",
        "• 'I have known him since our childhood.'"
      ]
    },
    q1: {
      q: "'It is many years since I _____ you.' Fill in the blank with the correct verb:",
      opts: ["saw", "have seen", "had seen", "see"],
      a: 0,
      exp: "According to the 'Since' rule: Present Indefinite/Perfect + since + Past Indefinite ('saw')."
    },
    q2: {
      q: "'No sooner had the teacher entered the classroom _____ the students stood up.'",
      opts: ["when", "then", "than", "before"],
      a: 2,
      exp: "'No sooner had' is correlative with 'than' (comparative form 'sooner' takes 'than'). 'Hardly' and 'Scarcely' take 'when'."
    },
    q3: {
      q: "Fill in the blank: 'The patient had died before the doctor _____.'",
      opts: ["came", "had come", "comes", "was coming"],
      a: 0,
      exp: "Rule: Past Perfect + before + Past Indefinite ('came'). Remember: Before-এর পূর্বে Had, After-এর পরে Had!"
    }
  },

  mod_en_05: {
    title: "Subject-Verb Agreement: 25 Golden Rules Matrix",
    sub: "Intervening Phrases, Either/Or Nearness & Fraction/Percentage Formulas",
    s1: {
      highlights: [
        "Core Law: A singular subject demands a singular verb; a plural subject demands a plural verb.",
        "Rule 1 (Intervening Phrases): Words joined by 'as well as, along with, together with, accompanied by, in addition to, with' do NOT affect the verb; the verb agrees with the FIRST subject!",
        "Example: 'The captain, along with his soldiers, WAS killed in action.'"
      ],
      body: "Subject-verb agreement is the single most tested grammar topic across all Bangladeshi admission tests."
    },
    s2: {
      highlights: [
        "Rule 2 (The Nearness Rule): With 'Either...or', 'Neither...nor', 'Not only...but also', the verb agrees with the NEAREST subject.",
        "Example: 'Neither the teacher nor the students WERE present.'",
        "Rule 3 (A number of vs The number of):",
        "• 'A number of' + Plural Noun + PLURAL verb (A number of students are absent).",
        "• 'The number of' + Plural Noun + SINGULAR verb (The number of students is fifty)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: Fractions and percentages take singular or plural depending on the noun after 'of': 'Two-thirds of the money IS spent'; 'Two-thirds of the apples ARE rotten.'",
        "Trap 2: Titles of books or films ending in -s take singular verbs: 'Gulliver's Travels IS an interesting novel.'",
        "Trap 3: Expressions of distance, money, and time take singular verbs: 'Fifty miles IS a long distance.'"
      ],
      tips: "💡 Pro-Tip: 'Each', 'Every', 'Everyone', 'Nobody' take singular verbs, even when followed by 'of the + plural noun'!"
    },
    s4: {
      highlights: [
        "DU Tested SVA Questions:",
        "• 'Bread and butter IS my favorite breakfast.' (Treated as a single concept).",
        "• 'Slow and steady WINS the race.'",
        "• 'Every boy and girl WAS given a prize.'"
      ]
    },
    q1: {
      q: "'The Prime Minister, accompanied by his ministers, _____ arriving shortly.'",
      opts: ["are", "is", "were", "have been"],
      a: 1,
      exp: "When subjects are connected by 'accompanied by', the verb agrees strictly with the first subject ('The Prime Minister' = singular -> 'is')."
    },
    q2: {
      q: "'The number of applicants _____ increasing rapidly this year.'",
      opts: ["are", "is", "were", "have been"],
      a: 1,
      exp: "'The number of' specifies a single statistical figure and always takes a singular verb ('is'). (In contrast, 'A number of' takes a plural verb)."
    },
    q3: {
      q: "'Neither the manager nor his assistants _____ able to solve the problem yesterday.'",
      opts: ["was", "were", "is", "are"],
      a: 1,
      exp: "With 'Neither...nor', the verb agrees with the nearest subject ('his assistants' = plural), and 'yesterday' indicates past tense -> 'were'."
    }
  },

  mod_en_06: {
    title: "Right Form of Verbs Master Formulas",
    sub: "Look Forward To, It Is High Time, Had Better & As If Construction Rules",
    s1: {
      highlights: [
        "The 'To + V-ing' Exception Matrix: Preposition 'to' normally takes base verb, BUT the following fixed idioms ALWAYS take [Verb + ing]:",
        "• Look forward to, With a view to, Be used to, Get used to, Accustomed to, Confess to, Object to, Devoted to.",
        "Example: 'I am looking forward to MEETING you' (NOT meet)."
      ],
      body: "Right Form of Verbs accounts for 3 to 4 direct questions in DU Unit B and Unit C exams."
    },
    s2: {
      highlights: [
        "The 'It Is Time / It Is High Time' Formula:",
        "• Structure 1: It is high time + Subject + PAST TENSE (V2) (It is high time we changed our habits).",
        "• Structure 2: It is high time + To + Base Verb (It is high time to start).",
        "The 'Had better / Would rather' Formula: Always followed by bare infinitive (Base verb without 'to')! (You had better GO home now)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'As if / As though': If clause 1 is Present -> were (He talks as if he were mad). If clause 1 is Past -> had been (He talked as if he had been mad).",
        "Trap 2: 'Lest ... should': Lest means 'for fear that' and is always followed by 'should + V1' (Walk fast lest you should miss the train). Never use 'not' with lest!",
        "Trap 3: Mind, worth, cannot help take [V+ing] (It is not worth buying)."
      ],
      tips: "💡 Pro-Tip: 'Used to' alone takes V1 (He used to smoke); but 'Be / Get used to' takes V-ing (He is used to smoking)."
    },
    s4: {
      highlights: [
        "DU Tested Right Form of Verb Items:",
        "• 'I went to the library with a view to reading books.'",
        "• 'You had better leave this place immediately.'",
        "• 'It is high time we acted on this issue.'"
      ]
    },
    q1: {
      q: "'I look forward to _____ from you soon.' Fill in the blank:",
      opts: ["hear", "hearing", "have heard", "heard"],
      a: 1,
      exp: "The phrasal preposition 'look forward to' is strictly followed by the gerund form [Verb + ing] ('hearing')."
    },
    q2: {
      q: "'It is high time we _____ our corrupt practices.'",
      opts: ["stop", "stopped", "have stopped", "had stopped"],
      a: 1,
      exp: "When 'It is high time' is followed by a subject pronoun/noun, the verb must be in the simple past tense (V2 -> 'stopped')."
    },
    q3: {
      q: "'He speaks as if he _____ everything.'",
      opts: ["knows", "knew", "has known", "had known"],
      a: 1,
      exp: "With 'as if' following a present tense verb ('speaks'), an unreal past or subjunctive verb ('knew' / 'were') is used."
    }
  },

  mod_en_07: {
    title: "Conditionals Master Matrix (1st, 2nd, 3rd & Inversions)",
    sub: "Zero to 3rd Conditionals, Unreal Past & The Had / Were Inversion Tricks",
    s1: {
      highlights: [
        "Zero Conditional: If + Present -> Present (General truths: If water reaches 100°C, it boils).",
        "1st Conditional (Real Future): If + Present Simple -> Will / Can / May + V1 (If it rains, we will stay home).",
        "2nd Conditional (Unreal Present): If + Past Simple -> Would / Could / Might + V1 (If I had money, I would buy a car)."
      ],
      body: "Conditional sentences test both verb morphology and hypothetical semantics. Inversion forms appear in 80% of DU papers."
    },
    s2: {
      highlights: [
        "3rd Conditional (Unreal Past / Regret):",
        "• Structure: If + Past Perfect (had + V3) -> Would / Could / Might have + V3.",
        "• Example: 'If he had studied harder, he WOULD HAVE PASSED the exam.'",
        "Conditional Inversions (Dropping 'If'):",
        "• 2nd: 'Were I a king...' = 'If I were a king...'",
        "• 3rd: 'Had I known the answer, I would have told you' = 'If I had known...'"
      ]
    },
    s3: {
      traps: [
        "Trap 1: Never use 'would have' inside the 'if' clause! Incorrect: 'If I would have known'. Correct: 'If I had known'.",
        "Trap 2: 'Unless' means 'If ... not'. Never put another negative inside an unless clause! Incorrect: 'Unless you do not come'.",
        "Trap 3: 'Had' as main verb is 2nd conditional: 'If I had a car' (had = V2, so use 'would drive', NOT 'would have driven')."
      ],
      tips: "💡 Pro-Tip: Check the 'had': If 'had' is followed by V3 -> 3rd conditional (would have + V3). If 'had' is alone with a noun -> 2nd conditional (would + V1)!"
    },
    s4: {
      highlights: [
        "DU Most Repeated Conditional Sentences:",
        "• 'Had I possessed the wings of a bird, I would have flown to you.'",
        "• 'If I were you, I would accept the job.'",
        "• 'Unless you work hard, you will fail.'"
      ]
    },
    q1: {
      q: "'If he _____ harder, he would have won the scholarship.'",
      opts: ["tried", "had tried", "would try", "has tried"],
      a: 1,
      exp: "The result clause has 'would have won' (3rd conditional), so the if-clause must take the past perfect tense ('had tried')."
    },
    q2: {
      q: "'Had I known about the meeting, I _____ you earlier.'",
      opts: ["would inform", "would have informed", "informed", "will inform"],
      a: 1,
      exp: "This is an inverted 3rd conditional ('Had I known' = 'If I had known'), which demands 'would have + V3' ('would have informed')."
    },
    q3: {
      q: "'If I had a million dollars, I _____ travel around the world.'",
      opts: ["will", "would", "would have", "had"],
      a: 1,
      exp: "Here 'had' is the simple past (V2) of have (2nd conditional), NOT an auxiliary for past perfect. Therefore, the result clause takes 'would + V1' ('would travel')."
    }
  },

  mod_en_08: {
    title: "Subjunctive Mood & Causative Verbs Toolkit",
    sub: "Mandative Subjunctive, Base Verb Mandate & Make/Have/Get Causative Formulas",
    s1: {
      highlights: [
        "The Mandative Subjunctive: Used to express demands, recommendations, or urgent requests.",
        "Golden Law: After subjunctive verbs or adjectives, the 'that' clause takes the SUBJECT + BASE VERB (V1 without s/es, no modals, no past tense).",
        "Key Subjunctive Verbs: Ask, Command, Demand, Insist, Order, Propose, Recommend, Request, Require, Suggest, Urge."
      ],
      body: "Subjunctive and Causative verbs are the favorite testing grounds for DU examiners to catch unprepared students."
    },
    s2: {
      highlights: [
        "Subjunctive Adjectives: Crucial, Essential, Imperative, Important, Mandatory, Necessary, Urgent, Vital.",
        "Example: 'The doctor recommended that he STOP smoking.' (NOT stops, NOT should stop!).",
        "Example: 'It is essential that she BE present at the meeting.' (NOT is, NOT was)."
      ]
    },
    s3: {
      traps: [
        "Causative Verbs Active Formulas:",
        "• MAKE + Person + BASE VERB (She made him wash the car).",
        "• HAVE + Person + BASE VERB (I had the mechanic repair my car).",
        "• GET + Person + TO + BASE VERB (I got him TO help me).",
        "Passive Causative Formula: HAVE / GET + Thing + PAST PARTICIPLE (V3) (I had / got my hair cut; I got my watch repaired)."
      ],
      tips: "💡 Mnemonic: Get needs 'to' with a person: 'Get someone TO do'; Make and Have take pure base verb!"
    },
    s4: {
      highlights: [
        "DU Subjunctive & Causative Trap Questions:",
        "• 'The judge ordered that the prisoner be released.'",
        "• 'The teacher made the students rewrite the essay.'",
        "• 'She got her brother to clean her room.'"
      ]
    },
    q1: {
      q: "'The doctor suggested that the patient _____ in bed for a week.'",
      opts: ["stays", "stay", "should stay", "stayed"],
      a: 1,
      exp: "'Suggest' is a mandative subjunctive verb. In the 'that' clause, the verb must be in its base form ('stay'), regardless of the subject."
    },
    q2: {
      q: "'The mother made her child _____ his vegetables.'",
      opts: ["eat", "to eat", "eating", "ate"],
      a: 0,
      exp: "Causative 'make' followed by a person takes a bare infinitive (base verb without 'to') -> 'eat'."
    },
    q3: {
      q: "'I need to get my computer _____ as soon as possible.'",
      opts: ["repair", "repaired", "to repair", "repairing"],
      a: 1,
      exp: "Passive causative formula: Get + Object (Thing) + Past Participle (V3) -> 'get my computer repaired'."
    }
  },

  mod_en_09: {
    title: "Negative Inversion & Modifiers (Dangling & Misplaced)",
    sub: "Negative Adverbs Inversion, Dangling Participle Fixes & Parallelism",
    s1: {
      highlights: [
        "Negative Inversion: When a sentence begins with a negative or restrictive adverb, the subject and auxiliary verb invert (Auxiliary + Subject + Main Verb).",
        "Trigger Adverbs: Never, Seldom, Rarely, Scarcely, Barely, Hardly, Little, Nowhere, Not only, In no way.",
        "Example: 'Rarely DOES he visit us' (NOT Rarely he visits us)."
      ],
      body: "Inversion and modifier questions test sophisticated sentence structure commonly featured in university reading and grammar sections."
    },
    s2: {
      highlights: [
        "Dangling Modifier Core Law: An introductory modifying phrase must immediately precede the noun it logically modifies!",
        "Incorrect: 'Walking in the park, a snake bit him.' (Was the snake walking in the park? No!)",
        "Correct: 'While he was walking in the park, a snake bit him.' OR 'Walking in the park, he was bitten by a snake.'"
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'Not only ... but also' inversion: 'Not only did he pass the exam, but he also won a prize.'",
        "Trap 2: Parallelism Law: Items in a series connected by and/or/but must share identical grammatical form (She likes swimming, hiking, and reading - all gerunds!).",
        "Trap 3: 'Under no circumstances should you open this door.'"
      ],
      tips: "💡 Pro-Tip: Look at the comma! The person or thing doing the action in the opening phrase MUST come right after the comma!"
    },
    s4: {
      highlights: [
        "DU Tested Inversion & Modifier Traps:",
        "• 'Seldom have I seen such an amazing sight.'",
        "• 'Having finished the assignment, the TV was turned on' (WRONG -> Having finished the assignment, he turned on the TV)."
      ]
    },
    q1: {
      q: "Choose the correct sentence with proper negative inversion:",
      opts: [
        "Seldom he comes to our house.",
        "Seldom does he come to our house.",
        "Seldom comes he to our house.",
        "He seldom does come to our house."
      ],
      a: 1,
      exp: "When 'Seldom' fronts the sentence, auxiliary inversion is mandatory: Seldom + does (auxiliary) + he (subject) + come (base verb)."
    },
    q2: {
      q: "Identify the sentence free from dangling modifier errors:",
      opts: [
        "Walking down the street, a car almost hit John.",
        "Walking down the street, John was almost hit by a car.",
        "While walking down the street, a car almost hit John.",
        "Having walked down the street, a car was seen by John."
      ],
      a: 1,
      exp: "John was doing the walking, so 'John' must immediately follow the introductory participial phrase."
    },
    q3: {
      q: "Which sentence observes correct grammatical parallelism?",
      opts: [
        "She likes dancing, singing, and to swim.",
        "She likes to dance, singing, and swimming.",
        "She likes dancing, singing, and swimming.",
        "She likes dancing, to sing, and to swim."
      ],
      a: 2,
      exp: "All three coordinate activities are balanced in identical gerund forms: dancing, singing, and swimming."
    }
  },

  mod_en_10: {
    title: "Voice Change & Indirect Narration Transformations",
    sub: "Passive Voice Quirks, Quasi-Passive & Indirect Speech Tense/Pronoun Shifts",
    s1: {
      highlights: [
        "Voice Basics: Active: Subject performs action; Passive: Subject receives action (Object + Be verb + Past Participle V3 + by/with + Subject).",
        "Imperative Passive: 'Do it' -> 'Let it be done'. 'Do not do it' -> 'Let it not be done'.",
        "Preposition Quirks: Annoyed with/at, Pleased with, Surprised at, Shocked at, Known to (NOT known by!)."
      ],
      body: "Voice and Narration test overall command of syntax and structural transformation."
    },
    s2: {
      highlights: [
        "Quasi-Passive Verbs (Active in form, passive in meaning):",
        "• 'Honey tastes sweet' -> 'Honey is sweet when it is tasted.'",
        "• 'The book sells well' -> 'The book is well sold.'",
        "Indirect Narration Tense Shifts: Present -> Past; Past Simple -> Past Perfect; Will -> Would; Can -> Could."
      ]
    },
    s3: {
      traps: [
        "Trap 1: Interrogative Narration: 'He asked me where I lived' (Word order becomes assertive: Subject + Verb, NOT where did I live!).",
        "Trap 2: 'Yes' in reporting: replied in the affirmative; 'No': replied in the negative.",
        "Trap 3: Reflexive verbs cannot be made passive directly: 'He killed himself' -> 'He was killed by himself' is WRONG."
      ],
      tips: "💡 Pro-Tip: In indirect questions, drop the auxiliary 'did/do' and never put a question mark at the end!"
    },
    s4: {
      highlights: [
        "DU Most Repeated Voice & Narration Items:",
        "• 'He is known to me.' (NOT known by me).",
        "• 'Panic seized the writer.' -> 'The writer was seized with panic.'",
        "• 'He asked me what my name was.' (NOT what was my name)."
      ]
    },
    q1: {
      q: "Change into passive: 'Honey tastes sweet.'",
      opts: [
        "Honey is tasted sweet.",
        "Honey is sweet when it is tasted.",
        "Sweet honey is tasted.",
        "Honey was sweet when tasted."
      ],
      a: 1,
      exp: "Quasi-passive sentences with linking verbs are converted using the formula: Subject + be verb + adjective + when + pronoun + be + V3."
    },
    q2: {
      q: "Choose the correct indirect narration for: He said to me, 'Where do you live?'",
      opts: [
        "He asked me where did I live.",
        "He asked me where I lived.",
        "He told me where I lived.",
        "He asked me where do I live."
      ],
      a: 1,
      exp: "In indirect questions, the clause word order shifts from question to statement (Subject + Verb: 'where I lived'), and the question mark disappears."
    },
    q3: {
      q: "'The news surprised all of us.' Change into passive voice:",
      opts: [
        "All of us were surprised by the news.",
        "All of us were surprised at the news.",
        "All of us was surprised with the news.",
        "All of us were surprised on the news."
      ],
      a: 1,
      exp: "The verb 'surprise' when taking an event or thing takes the preposition 'at', not 'by' ('surprised at the news')."
    }
  },

  mod_en_11: {
    title: "High-Frequency Idioms & Phrases Top 150",
    sub: "DU Top Repeated Idiomatic Expressions with Exact Admission Meanings",
    s1: {
      highlights: [
        "Idioms are phrases whose figurative meaning cannot be deduced from the literal definitions of the individual words.",
        "DU Favorite Top 10 Idioms:",
        "• Apple of discord = A cause of dispute or quarrel.",
        "• At sixes and sevens = In a state of total confusion or disorder.",
        "• Bolt from the blue = An unexpected and sudden disaster.",
        "• By leaps and bounds = Very rapidly.",
        "• White elephant = A costly but useless possession."
      ],
      body: "Learning high-frequency idioms by semantic categories guarantees 2 fast marks in DU English sections."
    },
    s2: {
      highlights: [
        "Critical Character & Action Idioms:",
        "• Maiden speech = The first speech delivered by someone.",
        "• Red letter day = A memorable and joyous day.",
        "• Once in a blue moon = Very rarely.",
        "• Through thick and thin = Under all circumstances, good and bad.",
        "• To cry over spilt milk = To regret what cannot be undone."
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'Cock and bull story' = An absurd, unbelievable tale (NOT a true story).",
        "Trap 2: 'In a nutshell' = In a few words, briefly and concisely.",
        "Trap 3: 'A snake in the grass' = A hidden, treacherous enemy."
      ],
      tips: "💡 Pro-Tip: Memorize the exact English meaning pairs; DU options usually quote Oxford dictionary definitions directly!"
    },
    s4: {
      highlights: [
        "DU Past Exam Idiom Matchers:",
        "• 'Burn the midnight oil' = To study or work late into the night.",
        "• 'Call it a day' = To stop working on something for the day.",
        "• 'Face the music' = To accept criticism or unpleasant consequences."
      ]
    },
    q1: {
      q: "What is the meaning of the idiom 'A white elephant'?",
      opts: [
        "A rare species of wild animal",
        "A very costly and troublesome possession of little practical use",
        "An enormous financial fortune",
        "A clean and spotless house"
      ],
      a: 1,
      exp: "'A white elephant' refers to something that is extremely expensive to maintain but yields no worthwhile practical return."
    },
    q2: {
      q: "The idiom 'A bolt from the blue' means:",
      opts: [
        "A thunderstorm in blue sky",
        "A completely unexpected shock or disaster",
        "A joyful surprise",
        "An electric shock"
      ],
      a: 1,
      exp: "'A bolt from the blue' denotes an unforeseen, sudden calamity or unpleasant event."
    },
    q3: {
      q: "What does 'Once in a blue moon' signify?",
      opts: ["Every lunar cycle", "Very rarely", "Frequently", "On clear nights"],
      a: 1,
      exp: "'Once in a blue moon' is an idiom used to describe something that happens extremely rarely."
    }
  },

  mod_en_12: {
    title: "Appropriate Prepositions Master Bank (Top 120)",
    sub: "Fixed Prepositions Matrix, Die Of/From/For Traps & High-Yield Combinations",
    s1: {
      highlights: [
        "Fixed prepositions must be committed to memory with their specific contextual meaning.",
        "The Famous 'DIE' Preposition Traps:",
        "• Die OF = a disease (He died of cholera / cancer).",
        "• Die FROM = an external cause/overeating (He died from overwork / hunger).",
        "• Die FOR = a noble cause or country (He died for his motherland).",
        "• Die BY = suicide or violence (He died by poison / his own hand)."
      ],
      body: "Appropriate prepositions represent the largest single vocabulary category in DU admissions, testing 2-3 items annually."
    },
    s2: {
      highlights: [
        "Essential High-Frequency Preposition Pairs:",
        "• Abound IN = plentiful in quantity (Fish abound in the river).",
        "• Abound WITH = teeming with life (The river abounds with fish).",
        "• Blind OF = blind in one eye (blind of the left eye).",
        "• Blind TO = blind to one's own faults (blind to his son's mistakes).",
        "• Congratulate ON = someone on success (NOT for!)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: 'Accused of' a crime (NOT accused for).",
        "Trap 2: 'Comply with' rules, 'Adhere to' regulations.",
        "Trap 3: 'Differ with' a person on opinion; 'Differ from' in physical appearance/characteristics."
      ],
      tips: "💡 Pro-Tip: Prepositions that never take an object after active verbs: discuss, describe, enter, marry, resemble (e.g., 'He discussed the matter', NOT discussed about!)."
    },
    s4: {
      highlights: [
        "DU Repeated Preposition Items:",
        "• 'He was charged with theft.'",
        "• 'I prefer reading to writing.' (Prefer takes 'to', never 'than').",
        "• 'He is senior to me by two years.'"
      ]
    },
    q1: {
      q: "Fill in the blank: 'The freedom fighter died _____ his country.'",
      opts: ["of", "from", "for", "by"],
      a: 2,
      exp: "To sacrifice one's life for a noble purpose, belief, or country takes 'die for' ('died for his country')."
    },
    q2: {
      q: "'I congratulated him _____ his brilliant success in the admission test.'",
      opts: ["for", "on", "at", "with"],
      a: 1,
      exp: "The verb 'congratulate' is strictly paired with the preposition 'on' (congratulate someone ON something)."
    },
    q3: {
      q: "Fill in the blank: 'He is senior _____ me in service.'",
      opts: ["than", "to", "from", "by"],
      a: 1,
      exp: "Comparative adjectives ending in -ior (senior, junior, superior, inferior, prior) take 'to', never 'than'."
    }
  },

  mod_en_13: {
    title: "Tricky Spellings & Confusing Words (Top Traps)",
    sub: "DU Top 50 Frequently Misspelled Words & Confusing Word Pairs Dissected",
    s1: {
      highlights: [
        "Spelling questions test double consonants, silent letters, and vowel shifts (ie vs ei).",
        "DU Top 10 High-Trap Spellings:",
        "• Bureaucracy (B-U-R-E-A-U-C-R-A-C-Y)",
        "• Questionnaire (double n: Q-U-E-S-T-I-O-N-N-A-I-R-E)",
        "• Lieutenant (L-I-E-U-T-E-N-A-N-T)",
        "• Millennium (double l, double n: M-I-L-L-E-N-N-I-U-M)",
        "• Accommodation (double c, double m: A-C-C-O-M-M-O-D-A-T-I-O-N)"
      ],
      body: "Spelling questions can be answered in 5 seconds if you know the exact consonant doubling traps."
    },
    s2: {
      highlights: [
        "Confusing Word Pairs Dissected:",
        "• Lie vs Lay:",
        "  - Lie / Lay / Lain (Intransitive: to recline on a bed; no object).",
        "  - Lay / Laid / Laid (Transitive: to place something down; takes object).",
        "• Principal (Chief / Head of College) vs Principle (Fundamental moral truth / rule).",
        "• Stationary (Standing still) vs Stationery (Paper & office supplies)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: Diarrhoea (D-I-A-R-R-H-O-E-A).",
        "Trap 2: Embarrassment (double r, double s: E-M-B-A-R-R-A-S-S-M-E-N-T).",
        "Trap 3: Complement (that completes) vs Compliment (praise)."
      ],
      tips: "💡 Pro-Tip for Stationery: StationERy has 'ER' for PapER and LettER; StationARy has 'AR' for cAR parked still!"
    },
    s4: {
      highlights: [
        "DU Tested Spelling Traps:",
        "• Maintenance (M-A-I-N-T-E-N-A-N-C-E; notice it is NOT maintainance!).",
        "• Privilege (P-R-I-V-I-L-E-G-E; notice no 'd'!).",
        "• Occurrence (O-C-C-U-R-R-E-N-C-E; double c, double r)."
      ]
    },
    q1: {
      q: "Identify the word with the correct spelling:",
      opts: ["Questionaire", "Questionnaire", "Questionair", "Qustionnaire"],
      a: 1,
      exp: "'Questionnaire' features a double 'n' (Q-U-E-S-T-I-O-N-N-A-I-R-E)."
    },
    q2: {
      q: "'He _____ down on the bed because he had a severe headache.' Choose the correct past tense:",
      opts: ["laid", "lay", "lied", "lain"],
      a: 1,
      exp: "The intransitive verb 'lie' (to recline) has past tense 'lay' (lie -> lay -> lain). 'Laid' requires a direct object (to place something)."
    },
    q3: {
      q: "Select the correctly spelled word:",
      opts: ["Bureaucracy", "Beurocracy", "Burocracy", "Bureaucrasy"],
      a: 0,
      exp: "The correct spelling is B-U-R-E-A-U-C-R-A-C-Y."
    }
  },

  mod_en_14: {
    title: "Figures of Speech & Literary Devices (DU Special)",
    sub: "Simile, Metaphor, Personification, Hyperbole, Oxymoron & Poetry Devices",
    s1: {
      highlights: [
        "Figures of speech enrich language by using words creatively rather than with literal definitions.",
        "Simile vs Metaphor:",
        "• Simile: Explicit comparison between two dissimilar things using 'like' or 'as' (He fights like a lion; Her cheeks are as red as a rose).",
        "• Metaphor: Direct implicit comparison stating one thing IS another (He is a lion in battle; All the world's a stage)."
      ],
      body: "DU Arts and Social Sciences units feature 1-2 direct literary identification questions each year."
    },
    s2: {
      highlights: [
        "Core Literary Devices:",
        "• Personification: Attributing human qualities to non-human things or abstractions (The wind whispered through the trees; Death lays his icy hands on kings).",
        "• Hyperbole: Deliberate, obvious exaggeration for poetic effect (I have told you a million times; Ten thousand saw I at a glance).",
        "• Oxymoron: Pairing two contradictory terms together (Deafening silence, sweet sorrow, bitter sweet, open secret)."
      ]
    },
    s3: {
      traps: [
        "Trap 1: Alliteration: Repetition of identical initial consonant sounds (Peter Piper picked a peck of pickled peppers).",
        "Trap 2: Onomatopoeia: Words that imitate natural sounds (buzz, hiss, murmur, splash).",
        "Trap 3: Synecdoche (part for the whole: 'All hands on deck' = sailors) vs Metonymy (associated symbol: 'The pen is mightier than the sword')."
      ],
      tips: "💡 Pro-Tip: If you see 'like' or 'as' comparing two things -> 100% Simile! If no 'like/as' -> Metaphor!"
    },
    s4: {
      highlights: [
        "DU Literature Past Questions:",
        "• 'I wandered lonely as a cloud' -> Simile (Wordsworth).",
        "• 'Ten thousand saw I at a glance' -> Hyperbole.",
        "• 'Parting is such sweet sorrow' -> Oxymoron (Shakespeare)."
      ]
    },
    q1: {
      q: "'I wandered lonely as a cloud'—which figure of speech is employed in this famous line?",
      opts: ["Metaphor", "Simile", "Personification", "Hyperbole"],
      a: 1,
      exp: "The poet William Wordsworth compares his lonely wandering directly to a floating cloud using the word 'as', which defines a Simile."
    },
    q2: {
      q: "Identify the figure of speech in: 'The deafening silence filled the courtroom.'",
      opts: ["Oxymoron", "Hyperbole", "Alliteration", "Onomatopoeia"],
      a: 0,
      exp: "Juxtaposing two contradictory concepts—'deafening' (extremely loud) and 'silence' (absence of sound)—creates an Oxymoron."
    },
    q3: {
      q: "In the line 'Death lays his icy hands on kings', what literary device is used?",
      opts: ["Metaphor", "Personification", "Simile", "Irony"],
      a: 1,
      exp: "Death is personified with human attributes ('icy hands'), making it a clear example of Personification."
    }
  }
};

console.log('English modules prepared. Exporting...');
module.exports = { englishModulesData };
