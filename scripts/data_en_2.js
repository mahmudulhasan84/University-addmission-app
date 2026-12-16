// Batch 4B: English (mod_en_11 to mod_en_20)
// Adds 5th deep-dive lecture slide + 15 unique, confusing/analytical MCQs per module

module.exports = {
  mod_en_11: {
    extraLectureSlide: {
      badgeText: "Idiom Trap Pairs",
      title: "High-Frequency Idioms & Phrases: Confusing Look-Alike Pairs",
      subtitle: "Idioms That Sound Similar But Have Opposite or Different Meanings",
      highlights: [
        "At a stretch (একটানা) vs At a loss (হতবুদ্ধি / কিংকর্তব্যবিমূঢ়) vs At sixes and sevens (বিশৃঙ্খল).",
        "By fits and starts (অনিয়মিতভাবে) vs By leaps and bounds (দ্রুতগতিতে).",
        "In black and white (লিখিতভাবে) vs In cold blood (ঠান্ডা মাথায় / নির্মমভাবে) vs Once in a blue moon (কদাচিৎ).",
        "A dark horse (অজ্ঞাত শক্তিশালী প্রতিদ্বন্দ্বী) vs A white elephant (ব্যয়বহুল কিন্তু অকেজো বস্তু) vs A black sheep (কুলাঙ্গার)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>DU Classic Traps:</strong><br>• <em>To beat about the bush</em> (আসল কথা এড়িয়ে যাওয়া) vs <em>To hit the nail on the head</em> (সঠিক কথা বলা)<br>• <em>Bring to book</em> (শাস্তি দেওয়া) vs <em>Read between the lines</em> (গোপন অর্থ বোঝা)<br>• <em>Hold water</em> (যুক্তিতে টেকা) vs <em>Fish out of water</em> (অস্বস্তিকর অবস্থা)<br>• <em>Kith and kin</em> (আত্মীয়স্বজন) vs <em>Rank and file</em> (সাধারণ মানুষ/সৈন্য)</p></div>`,
      tips: "Trap Alert: 'Maiden speech' means FIRST public speech (NOT a speech by a young woman!); 'Swan song' means LAST work/performance before death or retirement!"
    },
    mcqs: [
      {
        question: "What does the idiom 'A white elephant' mean?",
        options: [
          "A rare and auspicious gift",
          "A very costly but useless possession",
          "An innocent person blamed for others",
          "A powerful hidden enemy"
        ],
        answer: 1,
        explanation: "'A white elephant' refers to something expensive to maintain but of little practical use or profit."
      },
      {
        question: "If someone does a job 'by fits and starts', how do they do it?",
        options: [
          "With great enthusiasm and steady energy",
          "Irregularly and without steady effort",
          "At an amazingly rapid and steady pace",
          "With extreme care and near perfection"
        ],
        answer: 1,
        explanation: "'By fits and starts' means irregularly (in sudden bursts with pauses), whereas 'by leaps and bounds' means rapidly."
      },
      {
        question: "What is the meaning of 'To bring to book'?",
        options: [
          "To publish a new literary book soon",
          "To punish or call someone to account",
          "To study very hard for an exam",
          "To record all daily financial transactions"
        ],
        answer: 1,
        explanation: "'Bring to book' means to reprimand, punish, or demand an explanation from someone."
      },
      {
        question: "The phrase 'In black and white' means:",
        options: [
          "In a state of mourning",
          "In writing or in print",
          "Completely clear without gray areas",
          "In old-fashioned photography"
        ],
        answer: 1,
        explanation: "'In black and white' means put down in writing so there is official proof."
      },
      {
        question: "What does 'A dark horse' refer to?",
        options: [
          "A dangerous person with hidden evil intentions",
          "An unexpected winner with unknown abilities",
          "A constant disgrace to the entire family",
          "A loyal friend who always remains quiet"
        ],
        answer: 1,
        explanation: "A 'dark horse' is a surprise candidate/competitor who wins unexpectedly; 'black sheep' means a disgrace to the family."
      },
      {
        question: "His argument simply does not 'hold water'. Here 'hold water' means:",
        options: [
          "Contain deep emotional appeal",
          "Seem valid or convincing",
          "Last for a long time",
          "Provide steady financial benefit"
        ],
        answer: 1,
        explanation: "If an argument or theory 'holds water', it stands up to scrutiny and is logically sound."
      },
      {
        question: "The senator's 'maiden speech' was praised by all. 'Maiden speech' means:",
        options: [
          "A formal speech about women's rights",
          "The first public speech by someone",
          "A sentimental farewell address to colleagues",
          "An unprepared, impromptu speech in parliament"
        ],
        answer: 1,
        explanation: "'Maiden speech' means someone's very first speech (especially in parliament); 'swan song' is the final work."
      },
      {
        question: "What does 'To read between the lines' mean?",
        options: [
          "To read every single word slowly",
          "To understand the hidden or implied meaning",
          "To skip the unimportant middle paragraphs",
          "To proofread the entire text carefully"
        ],
        answer: 1,
        explanation: "'Reading between the lines' means grasping what is meant even though it is not explicitly stated."
      },
      {
        question: "The room was 'at sixes and sevens' after the burglary. This means:",
        options: [
          "In complete disorder and confusion",
          "Tightly locked from both sides",
          "Neatly divided into two parts",
          "Surprisingly quiet and totally peaceful"
        ],
        answer: 0,
        explanation: "'At sixes and sevens' means in a state of total confusion or disarray."
      },
      {
        question: "'Once in a blue moon' means:",
        options: [
          "Every full moon night",
          "Very rarely indeed",
          "Regularly every month",
          "Never in a lifetime"
        ],
        answer: 1,
        explanation: "'Once in a blue moon' means happening very rarely or seldom."
      },
      {
        question: "What does 'To burn the midnight oil' mean?",
        options: [
          "To waste valuable household resources",
          "To work or study late at night",
          "To cause an accidental kitchen fire",
          "To feel completely exhausted very early"
        ],
        answer: 1,
        explanation: "It means staying up late at night to study or work hard."
      },
      {
        question: "What is the meaning of 'To beat about the bush'?",
        options: [
          "To search thoroughly inside a forest",
          "To avoid reaching the main point",
          "To punish someone very harshly indeed",
          "To speak quite bluntly and rudely"
        ],
        answer: 1,
        explanation: "'Beat about the bush' means talking around a topic instead of coming directly to the point."
      },
      {
        question: "'To smell a rat' means:",
        options: [
          "To detect a bad odor",
          "To suspect trickery or foul play",
          "To catch a thief red-handed",
          "To be afraid of small things"
        ],
        answer: 1,
        explanation: "'Smell a rat' means to begin to suspect that something is wrong or deceitful."
      },
      {
        question: "What does 'Bolt from the blue' mean?",
        options: [
          "A sudden summer thunderstorm with lightning",
          "A completely unexpected and shocking event",
          "A bright ray of hope in darkness",
          "A remarkably fast marathon runner"
        ],
        answer: 1,
        explanation: "Like lightning from a clear blue sky, 'a bolt from the blue' is a total surprise or shock."
      },
      {
        question: "Choose the correct meaning of 'Kith and kin':",
        options: [
          "Close friends and bitter enemies",
          "Blood relatives and close kin",
          "Ordinary citizens of the country",
          "Both rich and poor people"
        ],
        answer: 1,
        explanation: "'Kith and kin' refers to one's friends and relatives (family connections)."
      }
    ]
  },

  mod_en_12: {
    extraLectureSlide: {
      badgeText: "Preposition Contrast Matrix",
      title: "Appropriate Prepositions: Meaning-Changing & Verb-Specific Traps",
      subtitle: "Same Verb + Different Preposition = Completely Different Meaning!",
      highlights: [
        "Die OF (disease: cancer, cholera) | Die FROM (overwork, overeating, injury) | Die FOR (country, noble cause) | Die BY (accident, poison, suicide).",
        "Blind TO (faults: 'blind to his son's faults') vs Blind IN/OF (one eye: 'blind in one eye').",
        "Consist OF (composed of: 'The committee consists of 5 members') vs Consist IN (lies in: 'Happiness consists in contentment').",
        "Compare TO (dissimilar things: 'Life is compared to a stage') vs Compare WITH (similar things: 'Compare Dhaka with Chattogram')."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Zero-Preposition Verbs (NEVER use a preposition after these in active voice!):</strong> <em>Discuss, Emphasize, Enter (a room), Investigate, Order, Resemble, Reach, Violate, Comprise, Sign, Marry</em>. Wrong: 'Discuss about the matter', 'Enter into the room', 'Resembles to her mother'. Right: 'Discuss the matter', 'Enter the room', 'Resembles her mother'!</p></div>`,
      tips: "Remember: 'Acquitted OF' (বেঁচে যাওয়া/খালাস পাওয়া), 'Devoid OF' (বর্জিত), 'Abstain FROM' (বিরত থাকা), 'Senior/Junior/Inferior/Superior/Prior TO' (NOT 'than'!)."
    },
    mcqs: [
      {
        question: "'Happiness consists _____ contentment, while the team consists _____ eleven players.'",
        options: ["of / in", "in / of", "with / of", "in / with"],
        answer: 1,
        explanation: "'Consist in' means 'lies in' (abstract quality), while 'consist of' means 'is composed of'."
      },
      {
        question: "'He died _____ dengue fever, whereas his uncle died _____ overwork.'",
        options: [
          "from / of",
          "of / from",
          "by / for",
          "of / by"
        ],
        answer: 1,
        explanation: "We die 'of' a disease, and die 'from' a cause like overeating, overwork, or wound."
      },
      {
        question: "Choose the grammatically correct sentence without redundant prepositions:",
        options: [
          "Let us discuss about the admission test.",
          "She resembles to her grandmother.",
          "The police are investigating the robbery.",
          "He entered into the examination hall."
        ],
        answer: 2,
        explanation: "'Investigate', 'discuss', 'resemble', and 'enter' (a physical place) are transitive verbs that take NO preposition."
      },
      {
        question: "'A mother is often blind _____ her child's faults.'",
        options: ["of", "in", "to", "with"],
        answer: 2,
        explanation: "'Blind to' means ignoring faults/defects; 'blind in/of' refers to physical blindness in an eye."
      },
      {
        question: "'This candidate is senior _____ me by three years.'",
        options: ["than", "from", "to", "over"],
        answer: 2,
        explanation: "Latin comparatives ending in '-ior' (senior, junior, superior, inferior, prior) always take 'to', never 'than'."
      },
      {
        question: "'The accused was finally acquitted _____ all charges.'",
        options: ["from", "with", "of", "by"],
        answer: 2,
        explanation: "'Acquitted' is always followed by the preposition 'of'."
      },
      {
        question: "'You must abstain _____ telling lies.'",
        options: ["of", "from", "to", "against"],
        answer: 1,
        explanation: "'Abstain' and 'refrain' are always followed by 'from'."
      },
      {
        question: "'I cannot cope _____ this excessive workload anymore.'",
        options: ["up with", "with", "over", "against"],
        answer: 1,
        explanation: "The correct idiom is 'cope with' (NOT 'cope up with', which is a common Bangladeshi/Indian English error!)."
      },
      {
        question: "'He is adept _____ solving complex mathematical problems.'",
        options: ["in", "at", "with", "for"],
        answer: 1,
        explanation: "'Adept at' (or 'good at') means skilled in doing something."
      },
      {
        question: "'The book comprises _____ ten chapters.' (Identify the correct option):",
        options: [
          "of (preposition)",
          "with (preposition)",
          "no preposition",
          "in (preposition)"
        ],
        answer: 2,
        explanation: "In active voice, 'comprise' means 'consist of' and takes NO preposition ('comprises ten chapters')."
      },
      {
        question: "'Poets often compare life _____ a stage.'",
        options: ["with", "to", "by", "against"],
        answer: 1,
        explanation: "'Compare to' is used to show similarity between two dissimilar things (life and stage)."
      },
      {
        question: "'His statement is devoid _____ any logic.'",
        options: ["from", "with", "of", "in"],
        answer: 2,
        explanation: "'Devoid' is always followed by 'of'."
      },
      {
        question: "'She is confident _____ winning the gold medal.'",
        options: ["to", "of", "for", "about"],
        answer: 1,
        explanation: "'Confident' takes 'of' before a noun/gerund ('confident of winning')."
      },
      {
        question: "'We must abide _____ the laws of the country.'",
        options: ["with", "to", "by", "on"],
        answer: 2,
        explanation: "'Abide by' means to obey or follow a rule/law."
      },
      {
        question: "'He has a strong antipathy _____ dishonesty.'",
        options: ["for", "to", "with", "of"],
        answer: 1,
        explanation: "'Antipathy' (strong dislike) takes 'to' (or 'towards')."
      }
    ]
  },

  mod_en_13: {
    extraLectureSlide: {
      badgeText: "Spelling & Confusable Words",
      title: "Tricky Spellings & Confusable Word Pairs (DU High-Yield)",
      subtitle: "Double Letters, '-ible/-able' & Homophone Traps",
      highlights: [
        "Double-Letter Traps: Accommodation (cc, mm), Committee (mm, tt, ee), Millennium (ll, nn), Embarrassment (rr, ss), Occurrence (cc, rr), Questionnaire (nn), Vacuum (c, uu), Parallel (ll, l).",
        "Single vs Double Traps: Separate (NOT seperate), Privilege (NOT priviledge), Definite (NOT definate), Restaurant (au), Bureaucracy (eau), Lieutenant (Lieu-ten-ant).",
        "Confusable Homophones: Stationary (স্থির) vs Stationery (মনোহারি/কাগজপত্র); Principle (নীতি) vs Principal (অধ্যক্ষ/প্রধান); Compliment (প্রশংসা) vs Complement (পরিপূরক); Affect (verb: প্রভাবিত করা) vs Effect (noun: ফলাফল).",
        "Elicit (verb: বের করে আনা) vs Illicit (adj: অবৈধ); Prescribe (নির্দেশ দেওয়া) vs Proscribe (নিষিদ্ধ করা)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Mnemonic Tricks:</strong><br>• <em>Station<strong>e</strong>ry</em> has '<strong>e</strong>' like <em>p<strong>e</strong>n</em> and <em>pap<strong>e</strong>r</em>; <em>Station<strong>a</strong>ry</em> has '<strong>a</strong>' like <em>st<strong>a</strong>nding</em>.<br>• <em>Princip<strong>al</strong></em> is your <em>p<strong>al</strong></em> (the headmaster/main); <em>Princip<strong>le</strong></em> is a <em>ru<strong>le</strong></em>.<br>• <em>Ac<strong>c</strong>o<strong>mm</strong>o<strong>d</strong>ation</em>: 2 c's, 2 m's!<br>• <em>Lieuten<strong>ant</strong></em>: 'Lie' + 'u' + 'ten' + 'ant'!</p></div>`,
      tips: "DU Favorite: 'Supercede' is WRONG -> correct spelling is 'Supersede' (with 's', not 'c')!"
    },
    mcqs: [
      {
        question: "Which of the following words is spelled CORRECTLY?",
        options: [
          "Accomodation",
          "Accommodation",
          "Acommodation",
          "Acomodation"
        ],
        answer: 1,
        explanation: "'Accommodation' has double 'c' and double 'm'."
      },
      {
        question: "Identify the correctly spelled word:",
        options: [
          "Questionaire",
          "Questionnaire",
          "Questionnair",
          "Questtionnaire"
        ],
        answer: 1,
        explanation: "'Questionnaire' has double 'n' and ends in '-aire'."
      },
      {
        question: "'The new curtains _____ the color of the sofa, while the guests _____ the host.'",
        options: [
          "compliment / complemented",
          "complement / complimented",
          "complement / complemented",
          "compliment / complimented"
        ],
        answer: 1,
        explanation: "'Complement' means to complete/enhance; 'compliment' means to praise."
      },
      {
        question: "Choose the correct spelling:",
        options: ["Supercede", "Supersede", "Suppercede", "Superseed"],
        answer: 1,
        explanation: "'Supersede' is spelled with '-sede' (not '-cede')."
      },
      {
        question: "'The _____ of the college is a man of high _____.'",
        options: [
          "principle / principal",
          "principal / principle",
          "principal / principal",
          "principle / principle"
        ],
        answer: 1,
        explanation: "'Principal' = head of a college; 'principle' = moral rule or standard."
      },
      {
        question: "Identify the INCORRECTLY spelled word:",
        options: ["Millennium", "Occurrence", "Seperate", "Privilege"],
        answer: 2,
        explanation: "'Seperate' is wrong; the correct spelling is 'Separate' (with 'a' in the middle)."
      },
      {
        question: "Which word means 'to draw out a response' as opposed to 'illegal'?",
        options: [
          "Illicit / Elicit",
          "Elicit / Illicit",
          "Ellicit / Ilicit",
          "Allude / Elude"
        ],
        answer: 1,
        explanation: "'Elicit' (verb) = draw out/evoke; 'Illicit' (adj) = forbidden/illegal."
      },
      {
        question: "Choose the correct spelling for 'Bureaucracy':",
        options: [
          "Bureaucracy",
          "Bureacracy",
          "Burocracy",
          "Bueraucracy"
        ],
        answer: 0,
        explanation: "'Bureaucracy' is spelled B-u-r-e-a-u-c-r-a-c-y."
      },
      {
        question: "'We bought pens and notebooks from the _____ shop, while the bus remained _____.'",
        options: [
          "stationary / stationery",
          "stationery / stationary",
          "stationery / stationery",
          "stationary / stationary"
        ],
        answer: 1,
        explanation: "'Stationery' = writing materials; 'stationary' = not moving."
      },
      {
        question: "Identify the correctly spelled word for 'Embarrassment':",
        options: [
          "Embarassment",
          "Embarrassment",
          "Embarrasment",
          "Embarasment"
        ],
        answer: 1,
        explanation: "'Embarrassment' has double 'r' and double 's'."
      },
      {
        question: "Choose the correct word: 'The heavy rain will _____ the harvest, and its _____ will be felt nationwide.'",
        options: [
          "effect / affect",
          "affect / effect",
          "affect / affect",
          "effect / effect"
        ],
        answer: 1,
        explanation: "'Affect' is primarily a verb (to influence); 'effect' is primarily a noun (the result)."
      },
      {
        question: "Which of the following is spelled CORRECTLY?",
        options: ["Vacuum", "Vaccum", "Vacume", "Vaccuum"],
        answer: 0,
        explanation: "'Vacuum' has one 'c' and double 'u'."
      },
      {
        question: "What does 'Proscribe' mean in contrast to 'Prescribe'?",
        options: [
          "To recommend medicine",
          "To forbid or outlaw something",
          "To write a preface",
          "To describe in advance"
        ],
        answer: 1,
        explanation: "'Prescribe' = recommend/order; 'Proscribe' = officially forbid or ban."
      },
      {
        question: "Choose the correctly spelled word:",
        options: ["Liutenant", "Lieutenant", "Leutenant", "Lieutanant"],
        answer: 1,
        explanation: "'Lieutenant' is spelled L-i-e-u-t-e-n-a-n-t."
      },
      {
        question: "Identify the correctly spelled word for 'Parallel':",
        options: ["Parallel", "Paralel", "Parrallel", "Parallell"],
        answer: 0,
        explanation: "'Parallel' has one 'r', double 'l' in the middle, and one 'l' at the end."
      }
    ]
  },

  mod_en_14: {
    extraLectureSlide: {
      badgeText: "Literary Devices Matrix",
      title: "Figures of Speech: Confusing Pairs & EFT Poetry Examples",
      subtitle: "Metaphor vs Simile, Oxymoron vs Paradox, Irony vs Satire & More",
      highlights: [
        "Simile (uses 'like/as': 'He fought like a lion') vs Metaphor (direct implied comparison: 'He was a lion in the fight').",
        "Oxymoron (two opposite words side-by-side: 'open secret', 'bittersweet', 'living dead') vs Paradox (a self-contradictory statement that reveals a deeper truth: 'Child is the father of man').",
        "Metonymy (closely associated object: 'The Crown' = King, 'The Pen is mightier than the Sword') vs Synecdoche (part represents whole or whole represents part: 'All hands on deck' = sailors, 'Bangladesh won the match' = the cricket team).",
        "Hyperbole (extreme exaggeration: 'Ten thousand saw I at a glance') vs Euphemism (mild expression for harsh reality: 'Passed away' = died)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>EFT & DU Classics:</strong><br>• <em>Personification:</em> Giving human traits to non-human things ('Time waits for no man', 'The wind whispered').<br>• <em>Alliteration:</em> Repetition of initial consonant sounds ('She sells seashells').<br>• <em>Assonance:</em> Repetition of vowel sounds.<br>• <em>Allusion:</em> Indirect reference to history/mythology/literature ('He is a real Romeo').</p></div>`,
      tips: "Trap Alert: 'Oxymoron' is usually a 2-word phrase ('deafening silence'), whereas 'Paradox' is a full statement/idea ('I must be cruel only to be kind')!"
    },
    mcqs: [
      {
        question: "Identify the figure of speech in 'The child is father of the man':",
        options: ["Oxymoron", "Paradox", "Simile", "Euphemism"],
        answer: 1,
        explanation: "A statement that appears self-contradictory on the surface yet expresses a profound truth is a Paradox."
      },
      {
        question: "In 'All hands on deck', the word 'hands' representing sailors is an example of:",
        options: ["Metonymy", "Synecdoche", "Personification", "Hyperbole"],
        answer: 1,
        explanation: "Using a part ('hands') to represent the whole person ('sailors') is Synecdoche."
      },
      {
        question: "'The pen is mightier than the sword' illustrates which literary device?",
        options: ["Simile", "Metonymy", "Oxymoron", "Alliteration"],
        answer: 1,
        explanation: "'Pen' stands for written ideas/persuasion and 'sword' stands for military force—associated objects substituting for concepts is Metonymy."
      },
      {
        question: "'An open secret' and 'deafening silence' are examples of:",
        options: ["Paradox", "Oxymoron", "Irony", "Pun"],
        answer: 1,
        explanation: "Placing two contradictory words immediately side by side forms an Oxymoron."
      },
      {
        question: "In Wordsworth's 'Ten thousand saw I at a glance', what figure of speech is used?",
        options: ["Understatement", "Hyperbole", "Metaphor", "Synecdoche"],
        answer: 1,
        explanation: "Deliberate exaggeration for poetic emphasis ('ten thousand at a glance') is Hyperbole."
      },
      {
        question: "'He passed away peacefully' instead of 'He died' is an example of:",
        options: ["Irony", "Euphemism", "Personification", "Allusion"],
        answer: 1,
        explanation: "Using a gentle, polite expression in place of a harsh or unpleasant one ('died') is Euphemism."
      },
      {
        question: "Which sentence contains Personification?",
        options: [
          "Life is merely a walking dark shadow.",
          "She is as busy as a honeybee.",
          "The angry storm swallowed the tiny boat.",
          "He surely has a cold heart of stone."
        ],
        answer: 2,
        explanation: "Attributing human emotion ('angry') and action ('swallowed') to a storm is Personification."
      },
      {
        question: "'She sells seashells by the seashore' primarily demonstrates:",
        options: ["Assonance", "Alliteration", "Onomatopoeia", "Metaphor"],
        answer: 1,
        explanation: "Repetition of the same initial consonant sound ('s/sh') in closely connected words is Alliteration."
      },
      {
        question: "What is 'Onomatopoeia'?",
        options: [
          "Comparing two totally unlike things directly",
          "Words that imitate natural everyday sounds",
          "Referring to a famous mythological figure",
          "Saying the opposite of what is meant"
        ],
        answer: 1,
        explanation: "Words whose sound imitates the actual sound they describe ('buzz', 'murmur', 'splash') are Onomatopoeia."
      },
      {
        question: "Calling a treacherous friend 'a real Judas' is an example of:",
        options: ["Simile", "Allusion", "Oxymoron", "Euphemism"],
        answer: 1,
        explanation: "An indirect reference to a well-known historical, biblical, or literary figure/event is an Allusion."
      },
      {
        question: "In 'Life is but a walking shadow', the figure of speech is:",
        options: ["Simile", "Metaphor", "Hyperbole", "Irony"],
        answer: 1,
        explanation: "Directly equating 'Life' to 'a walking shadow' without using 'like' or 'as' is a Metaphor."
      },
      {
        question: "When a speaker says 'What lovely weather!' during a devastating cyclone, it is:",
        options: ["Paradox", "Verbal Irony", "Euphemism", "Synecdoche"],
        answer: 1,
        explanation: "Saying the exact opposite of what one actually means for humorous or emphatic effect is Verbal Irony."
      },
      {
        question: "What distinguishes a Simile from a Metaphor?",
        options: [
          "Simile is used in prose, whereas Metaphor is used in poetry.",
          "Simile uses 'like' or 'as', whereas Metaphor compares things directly.",
          "Metaphor is always longer than Simile in modern English prose.",
          "Simile compares identical things, whereas Metaphor compares unrelated nouns."
        ],
        answer: 1,
        explanation: "Simile uses 'like/as' ('brave as a lion'), while Metaphor states one thing IS another ('he is a lion')."
      },
      {
        question: "Identify the Pun (play on words) in the following:",
        options: [
          "The bright stars danced in the night sky.",
          "A boiled egg every morning is hard to beat.",
          "He is nearly as tall as a young giraffe.",
          "The White House issued an urgent press statement."
        ],
        answer: 1,
        explanation: "'Hard to beat' plays on two meanings: physically beating an egg and 'difficult to surpass'."
      },
      {
        question: "'The White House announced a new policy.' Here 'The White House' is an example of:",
        options: ["Simile", "Metonymy", "Oxymoron", "Alliteration"],
        answer: 1,
        explanation: "Using the building ('The White House') to represent the US President/administration is Metonymy."
      }
    ]
  },

  mod_en_15: {
    extraLectureSlide: {
      badgeText: "Clauses & Parallelism",
      title: "Noun, Adjective & Adverbial Clauses + Parallelism Mastery",
      subtitle: "How to Identify Any Clause Instantly & Fix Faulty Parallelism",
      highlights: [
        "Noun Clause (Substitute with 'IT'): Acts as Subject, Object, Object of Preposition, or Apposition. ('What he said is true' -> 'IT is true').",
        "Adjective (Relative) Clause (Modifies a NOUN/PRONOUN right before it): Introduced by who, which, that, where, when, why. ('I know the place WHERE he lives' -> modifies 'place' = Adjective Clause!).",
        "Adverbial Clause (Modifies a VERB/ADJECTIVE/ADVERB): Answers When, Where, Why, How, Under what condition. ('I will go WHERE he lives' -> modifies 'go' = Adverbial Clause of Place!).",
        "Parallelism Rule: Items joined by 'and, but, or, than, as, both...and, either...or, not only...but also' MUST be in the same grammatical form (all nouns, all gerunds, or all infinitives)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>The 'Where / When' Clause Trap:</strong><br>• 'I know <strong>where he lives</strong>.' (No antecedent noun -> Noun Clause!)<br>• 'I know <em>the place</em> <strong>where he lives</strong>.' (Modifies 'the place' -> Adjective Clause!)<br>• 'Go <strong>where he lives</strong>.' (Modifies verb 'Go' -> Adverbial Clause!)<br>Same clause 'where he lives', THREE different types depending on what precedes it!</p></div>`,
      tips: "Parallelism Check: 'Not only + X + but also + Y' -> X and Y must match! Wrong: 'He not only likes swimming but also to run.' Right: 'He likes not only swimming but also running.'"
    },
    mcqs: [
      {
        question: "In 'I know the place where he was born', the underlined clause 'where he was born' is a/an:",
        options: [
          "Noun Clause",
          "Adjective Clause",
          "Adverbial Clause",
          "Principal Clause"
        ],
        answer: 1,
        explanation: "It modifies the noun 'the place' immediately preceding it, so it functions as an Adjective (Relative) Clause."
      },
      {
        question: "In 'I know where he was born', the clause 'where he was born' is a/an:",
        options: [
          "Noun Clause",
          "Adjective Clause",
          "Adverbial Clause",
          "Coordinate Clause"
        ],
        answer: 0,
        explanation: "There is no antecedent noun; 'where he was born' is the direct object of 'know' (replaceable by 'it'), so it is a Noun Clause."
      },
      {
        question: "In 'You may go wherever you like', the clause 'wherever you like' is a/an:",
        options: [
          "Noun Clause as Object",
          "Adjective Clause of Place",
          "Adverbial Clause of Place",
          "Independent Main Clause"
        ],
        answer: 2,
        explanation: "It modifies the verb 'go' by telling WHERE you may go, making it an Adverbial Clause of Place."
      },
      {
        question: "Choose the sentence that demonstrates correct Parallelism:",
        options: [
          "She likes reading, swimming, and to hike in the mountains.",
          "She likes to read, swimming, and hiking in the mountains.",
          "She likes reading, swimming, and hiking in the mountains.",
          "She likes to read, to swim, and hiking in the mountains."
        ],
        answer: 2,
        explanation: "All three items in the list must share the same grammatical form—here, three gerunds ('reading', 'swimming', 'hiking')."
      },
      {
        question: "Identify the Noun Clause functioning as the SUBJECT of the sentence:",
        options: [
          "He told me that he would come.",
          "That he is honest is known to all.",
          "This is the house that Jack built.",
          "Wait right here until I return home."
        ],
        answer: 1,
        explanation: "'That he is honest' acts as the subject of the verb 'is known' (replaceable by 'It')."
      },
      {
        question: "Fix the faulty parallelism: 'The new manager is not only efficient _____.'",
        options: [
          "but also has politeness",
          "but also polite",
          "and polite as well",
          "but also being polite"
        ],
        answer: 1,
        explanation: "'Not only' is followed by an adjective ('efficient'), so 'but also' must also be followed by an adjective ('polite')."
      },
      {
        question: "In 'Though he is poor, he is honest', 'Though he is poor' is a/an:",
        options: [
          "Noun Clause as Subject",
          "Adjective Clause of Quality",
          "Adverbial Clause of Concession",
          "Independent Main Clause"
        ],
        answer: 2,
        explanation: "Clauses introduced by 'though / although / even though' express contrast/concession and are Adverbial Clauses."
      },
      {
        question: "Which sentence uses 'both...and' with correct parallelism?",
        options: [
          "He is both famous in Bangladesh and abroad.",
          "He is famous both in Bangladesh and abroad.",
          "Both he is famous in Bangladesh and abroad.",
          "He both is famous in Bangladesh and abroad."
        ],
        answer: 1,
        explanation: "'Both' must precede the first prepositional phrase ('in Bangladesh') to match 'and abroad'."
      },
      {
        question: "In 'The news that he died shocked us', 'that he died' is a/an:",
        options: [
          "Adjective Clause modifying the noun 'news'",
          "Noun Clause in Apposition to 'news'",
          "Adverbial Clause of Reason for 'news'",
          "Coordinate Clause joined by 'that' here"
        ],
        answer: 1,
        explanation: "'That he died' explains what 'the news' is (it is not a relative pronoun 'which' replacing 'news'), so it is a Noun Clause in Apposition."
      },
      {
        question: "Choose the sentence with proper parallel structure:",
        options: [
          "It is always better to give than receiving.",
          "It is better to give than to receive.",
          "Giving freely is much better than to receive.",
          "To give freely is better than receiving."
        ],
        answer: 1,
        explanation: "Both sides of 'than' must match: infinitive ('to give') compared with infinitive ('to receive')."
      },
      {
        question: "'Strike while the iron is hot.' Here 'while the iron is hot' is a/an:",
        options: [
          "Noun Clause as Object",
          "Adjective Clause of Time",
          "Adverbial Clause of Time",
          "Independent Principal Clause"
        ],
        answer: 2,
        explanation: "It tells WHEN to strike, modifying the verb 'strike', so it is an Adverbial Clause of Time."
      },
      {
        question: "Identify the Adjective Clause:",
        options: [
          "Tell me clearly why you are crying today.",
          "I do not know the reason why he left.",
          "He left early because he was very angry.",
          "Do whatever you want to do right now."
        ],
        answer: 1,
        explanation: "'Why he left' modifies the noun 'the reason', making it an Adjective Clause."
      },
      {
        question: "Which sentence has a Noun Clause as the object of a preposition?",
        options: [
          "Pay attention to what the teacher says.",
          "The boy who sits here is my friend.",
          "She cried loudly when she heard the news.",
          "What you say about him is completely true."
        ],
        answer: 0,
        explanation: "'What the teacher says' follows the preposition 'to' as its object."
      },
      {
        question: "Correct the parallelism: 'The duties of the secretary include taking notes, filing letters, and _____.'",
        options: [
          "to answer the phone",
          "she answers the phone",
          "answering the phone",
          "answer the phone"
        ],
        answer: 2,
        explanation: "Matching 'taking notes' and 'filing letters' requires the gerund 'answering the phone'."
      },
      {
        question: "In 'He walked so fast that I could not overtake him', 'that I could not overtake him' is a/an:",
        options: [
          "Noun Clause as Object",
          "Adjective Clause of Manner",
          "Adverbial Clause of Result",
          "Independent Coordinate Clause"
        ],
        answer: 2,
        explanation: "'So...that' introduces an Adverbial Clause of Result modifying 'so fast'."
      }
    ]
  },

  mod_en_16: {
    extraLectureSlide: {
      badgeText: "One-Word & Phrasal Verbs",
      title: "One Word Substitution & High-Yield Phrasal Verbs",
      subtitle: "Confusing '-cide', '-phobia', '-cracy' & Phrasal Verb Traps",
      highlights: [
        "Killing (-cide): Homicide (human), Patricide (father), Matricide (mother), Fratricide (brother), Regicide (king), Genocide (race), Infanticide (infant).",
        "Fear (-phobia) & Love (-phile): Claustrophobia (enclosed spaces), Xenophobia (foreigners), Hydrophobia (water), Bibliophile (lover of books), Philanthropist (lover of mankind), Misanthrope (hater of mankind).",
        "Phrasal Verbs — PUT: Put off (postpone), Put out (extinguish), Put up with (tolerate), Put down (suppress/write down).",
        "Phrasal Verbs — CALL & LOOK: Call off (cancel), Call on (visit a person), Call at (visit a place), Look into (investigate), Look down upon (hate/despise), Look up to (respect)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>More Must-Know Phrasal Verbs:</strong><br>• <em>Break into</em> (চুরি করতে ঢোকা) vs <em>Break out</em> (প্রাদুর্ভাব ঘটা—war/disease) vs <em>Break down</em> (নষ্ট হওয়া/ভেঙে পড়া)<br>• <em>Give in</em> (নতি স্বীকার করা) vs <em>Give up</em> (ত্যাগ করা)<br>• <em>Turn down</em> (প্রত্যাখ্যান করা) vs <em>Turn up</em> (উপস্থিত হওয়া)<br>• <em>Make out</em> (বুঝতে পারা) vs <em>Make up</em> (ক্ষতিপূরণ/মনস্থির করা)</p></div>`,
      tips: "DU Trap: 'Call ON' a person (কারো সাথে দেখা করা) vs 'Call AT' a place (কোনো স্থানে যাওয়া)!"
    },
    mcqs: [
      {
        question: "What is the one-word substitution for 'A person who hates mankind'?",
        options: ["Philanthropist", "Misanthrope", "Misogynist", "Altruist"],
        answer: 1,
        explanation: "'Misanthrope' (mis = hate + anthropos = mankind) is a hater of mankind; 'Philanthropist' is a lover of mankind."
      },
      {
        question: "The meeting had to be _____ due to the heavy storm, while the firemen _____ the blaze.",
        options: [
          "put out / put off",
          "put off / put out",
          "called on / put down",
          "put up with / put off"
        ],
        answer: 1,
        explanation: "'Put off' means to postpone; 'put out' means to extinguish (a fire)."
      },
      {
        question: "What does 'Regicide' mean?",
        options: [
          "The killing of one's brother",
          "The killing of a king",
          "The killing of a whole race",
          "The killing of an infant"
        ],
        answer: 1,
        explanation: "'Regicide' = killing a king; 'Fratricide' = brother; 'Genocide' = race; 'Infanticide' = infant."
      },
      {
        question: "I cannot _____ his rude behavior any longer. Choose the right phrasal verb:",
        options: ["put off", "put out", "put up with", "put down"],
        answer: 2,
        explanation: "'Put up with' means to tolerate or endure something unpleasant."
      },
      {
        question: "A person who is 'Omnipotent' is one who:",
        options: [
          "Knows everything",
          "Is present everywhere",
          "Is all-powerful",
          "Eats everything"
        ],
        answer: 2,
        explanation: "'Omnipotent' = all-powerful; 'Omniscient' = all-knowing; 'Omnipresent' = present everywhere."
      },
      {
        question: "The police promised to _____ the mysterious disappearance.",
        options: ["look after", "look into", "look down upon", "look up to"],
        answer: 1,
        explanation: "'Look into' means to investigate or examine."
      },
      {
        question: "What is 'Bibliophile'?",
        options: [
          "A person who deeply fears printed books",
          "A great lover and collector of books",
          "A person who writes famous personal biographies",
          "A carefully arranged list of rare books"
        ],
        answer: 1,
        explanation: "'Biblio' (book) + 'phile' (lover) = a lover of books."
      },
      {
        question: "The workers decided to _____ the strike after their demands were met.",
        options: ["call on", "call off", "call in", "call for"],
        answer: 1,
        explanation: "'Call off' means to cancel."
      },
      {
        question: "A government run by the wealthy/rich is called:",
        options: ["Aristocracy", "Plutocracy", "Oligarchy", "Theocracy"],
        answer: 1,
        explanation: "'Plutocracy' = rule by the wealthy; 'Aristocracy' = nobility; 'Theocracy' = religious leaders."
      },
      {
        question: "He _____ my offer of help without giving any reason.",
        options: ["turned up", "turned down", "turned out", "turned over"],
        answer: 1,
        explanation: "'Turn down' means to reject or refuse; 'turn up' means to arrive/appear."
      },
      {
        question: "What does 'Claustrophobia' mean?",
        options: [
          "Fear of high open mountain places",
          "Fear of unknown foreign strangers",
          "Fear of enclosed or small spaces",
          "Fear of deep open water bodies"
        ],
        answer: 2,
        explanation: "'Claustrophobia' is the irrational fear of confined/enclosed spaces."
      },
      {
        question: "Dengue fever has _____ in several districts this monsoon.",
        options: ["broken into", "broken out", "broken down", "broken up"],
        answer: 1,
        explanation: "'Break out' is used for the sudden start/spread of war, fire, or disease."
      },
      {
        question: "One who can use both hands equally well is called:",
        options: ["Ambiguous", "Ambidextrous", "Ambivalent", "Amphibious"],
        answer: 1,
        explanation: "'Ambidextrous' = able to use both left and right hands with equal skill."
      },
      {
        question: "I could barely _____ what he was whispering in the noisy hall.",
        options: ["make up", "make out", "make for", "make over"],
        answer: 1,
        explanation: "'Make out' means to understand, see, or hear clearly."
      },
      {
        question: "A speech delivered without any previous preparation is called:",
        options: ["Verbatim", "Extempore", "Soliloquy", "Epilogue"],
        answer: 1,
        explanation: "'Extempore' (or 'Impromptu') means spoken or done without prior preparation."
      }
    ]
  },

  mod_en_17: {
    extraLectureSlide: {
      badgeText: "Reading & Cloze Hacks",
      title: "Reading Comprehension, Tone & Cloze Test Elimination Hacks",
      subtitle: "How to Solve Unseen Passages & Cloze Tests Under Time Pressure",
      highlights: [
        "Main Idea / Title Questions: Read the FIRST sentence and LAST sentence of each paragraph carefully. Avoid options that are too narrow (only 1 detail) or too broad (outside the passage).",
        "Author's Tone Words: Objective/Neutral (নিরপেক্ষ), Critical (সমালোচনামূলক), Optimistic (আশাবাদী), Skeptical (সন্দেহপ্রবণ), Satirical (ব্যঙ্গাত্মক), Nostalgic (স্মৃতিকাতর).",
        "Inference Questions: Never pick an option that contradicts the passage or brings in outside facts not implied in the text.",
        "Cloze Test Strategy: Check (1) Part of Speech needed in the blank, (2) Collocation/Preposition right after the blank, and (3) Contrast/Continuation connectors (However, Moreover, Despite)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Extreme Word Trap in RC:</strong> Options containing extreme words like <em>always, never, completely, only, all, impossible</em> are usually WRONG unless the passage explicitly uses those exact absolutes! Prefer moderate words like <em>often, may, suggests, primarily</em>.</p></div>`,
      tips: "Pro Tip: In 'It refers to...' questions, ALWAYS read the sentence BEFORE 'it' and check singular/plural agreement!"
    },
    mcqs: [
      {
        question: "When answering a 'Best Title' or 'Main Idea' question in Reading Comprehension, which option should you eliminate?",
        options: [
          "An option summarizing the central theme of all paragraphs",
          "An option focusing only on a minor paragraph example",
          "An option closely matching the main topic sentence",
          "An option clearly reflecting the author's primary purpose"
        ],
        answer: 1,
        explanation: "A good title/main idea must cover the whole passage, not just a minor detail or single example."
      },
      {
        question: "Read the excerpt: 'While technology connects us globally, it often leaves us lonelier in our own living rooms.' What is the author's tone?",
        options: [
          "Euphoric and celebratory",
          "Reflective and mildly critical",
          "Indifferent and apathetic",
          "Humorous and sarcastic"
        ],
        answer: 1,
        explanation: "The contrast between global connection and personal loneliness shows a thoughtful, reflective, and mildly critical tone."
      },
      {
        question: "In a Cloze Test: '_____ his immense wealth, he remained humble and approachable.' Which connector fits best?",
        options: ["Because of", "In addition to", "Despite", "Owing to"],
        answer: 2,
        explanation: "Immense wealth vs remaining humble is a contrast, requiring the preposition 'Despite' (NOT 'Despite of')."
      },
      {
        question: "In a passage: 'The committee postponed the festival because it lacked sufficient funds.' What does 'it' refer to?",
        options: ["The festival", "The committee", "Sufficient funds", "The postponement"],
        answer: 1,
        explanation: "'The committee' is the singular subject that lacked funds."
      },
      {
        question: "Which clue most strongly signals a CONTRAST in a Cloze Test?",
        options: ["Furthermore", "Nevertheless", "Consequently", "Similarly"],
        answer: 1,
        explanation: "'Nevertheless' (like 'however' and 'yet') signals contrast; the others signal addition, result, or similarity."
      },
      {
        question: "Read: 'The policy was initially hailed as a panacea, though critics soon exposed its fatal flaws.' What does 'panacea' most likely mean from context?",
        options: [
          "A complete and sudden failure",
          "A cure-all or universal solution",
          "A brief and temporary delay",
          "A heavy long-term financial burden"
        ],
        answer: 1,
        explanation: "Contrasted with 'fatal flaws', 'panacea' means a remedy for all problems/difficulties."
      },
      {
        question: "In an Inference question, what makes an answer choice INCORRECT?",
        options: [
          "It is logically implied by the given text.",
          "It relies on unsupported outside assumptions.",
          "It accurately paraphrases the author's main argument.",
          "It carefully avoids extreme absolute claims."
        ],
        answer: 1,
        explanation: "Inferences must be strictly supported by evidence in the passage, never outside knowledge."
      },
      {
        question: "Cloze Test: 'The scientist was _____ for her groundbreaking discovery.' (Choose the best fit):",
        options: ["reprimanded", "acclaimed", "ostracized", "neglected"],
        answer: 1,
        explanation: "A 'groundbreaking discovery' naturally leads to being praised or 'acclaimed'."
      },
      {
        question: "If an author writes with 'skepticism', their attitude is:",
        options: [
          "Blindly believing",
          "Doubtful and questioning",
          "Deeply nostalgic",
          "Overly optimistic"
        ],
        answer: 1,
        explanation: "'Skeptical' means having doubts or reservations rather than accepting claims easily."
      },
      {
        question: "Cloze Test: 'Hardly had the lecture begun _____ the power went out.'",
        options: ["than", "when", "so", "then"],
        answer: 1,
        explanation: "'Hardly...when' is the standard correlative pair."
      },
      {
        question: "Read: 'Unlike her verbose brother, Maya is known for her laconic remarks.' What does 'laconic' mean?",
        options: [
          "Using very few words; concise",
          "Speaking very loudly and clearly",
          "Being overly emotional and dramatic",
          "Repeating the same point often"
        ],
        answer: 0,
        explanation: "'Unlike her verbose (wordy) brother' gives a direct contrast clue: 'laconic' means brief and concise."
      },
      {
        question: "Which option is usually a trap in Reading Comprehension multiple-choice questions?",
        options: [
          "Moderate statements using qualifiers like 'often' or 'may'",
          "Extreme absolute statements like 'always' or 'never'",
          "Paraphrased ideas taken directly from the passage",
          "Logical conclusions drawn from the given data"
        ],
        answer: 1,
        explanation: "Extreme qualifiers ('always', 'never', 'all') are classic distractors unless explicitly stated in the passage."
      },
      {
        question: "Cloze Test: 'The project failed not because of laziness, _____ because of poor planning.'",
        options: ["and", "but", "or", "so"],
        answer: 1,
        explanation: "'Not because of X, but because of Y' is a standard parallel contrast structure."
      },
      {
        question: "What does 'Pragmatic' mean in a passage describing a leader's approach?",
        options: [
          "Overly dreamy and quite impractical",
          "Practical and focused on results",
          "Extremely stubborn and very rigid",
          "Quite careless and overly impulsive"
        ],
        answer: 1,
        explanation: "'Pragmatic' means dealing with things sensibly and realistically."
      },
      {
        question: "Cloze Test: 'She is keen _____ pursuing higher studies in linguistics.'",
        options: ["at", "in", "on", "with"],
        answer: 2,
        explanation: "'Keen' takes the preposition 'on' before a gerund/noun ('keen on pursuing')."
      }
    ]
  },

  mod_en_18: {
    extraLectureSlide: {
      badgeText: "DU High-Yield Vocabulary",
      title: "Synonyms & Antonyms: Root Words & High-Frequency DU Matrix",
      subtitle: "Prefix/Root Decoding + Most Repeated DU Vocabulary Pairs",
      highlights: [
        "Positive/Praise Words: Benevolent (দয়ালু), Magnanimous (মহানুভব), Altruistic (পরোপকারী), Laudable (প্রশংসনীয়), Erudite (পণ্ডিত), Lucid (স্বচ্ছ/স্পষ্ট), Eloquent (বাগ্মী).",
        "Negative/Criticism Words: Malevolent (অনিষ্টকারী), Parsimonious/Frugal (কৃপণ/মিতব্যয়ী), Obsolete (অপ্রচলিত), Ephemeral (ক্ষণস্থায়ী), Ubiquitous (সর্বব্যাপী), Ambiguous (দ্ব্যর্থক).",
        "Root Clues: BEN/BON = good (benign, benefit); MAL = bad (malice, malign); OMNI = all; EU = good/well (eulogy, euphemism); CHRON = time (chronic, synchronize).",
        "Subtle Traps: 'Frugal' (মিতব্যয়ী - positive) vs 'Stingy/Parsimonious' (কৃপণ - negative); 'Disinterested' (নিরপেক্ষ/impartial) vs 'Uninterested' (অনাগ্রহী)!"
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>DU Classic Vocab Pairs:</strong><br>• <em>Ephemeral</em> (ক্ষণস্থায়ী) ↔ <em>Perpetual / Eternal</em> (চিরস্থায়ী)<br>• <em>Gregarious</em> (মিশুক) ↔ <em>Reclusive / Introverted</em> (নির্জনে বাসকারী)<br>• <em>Mitigate / Alleviate</em> (প্রশমিত করা) ↔ <em>Aggravate / Exacerbate</em> (তীব্রতর করা)<br>• <em>Candor / Candid</em> (অকপট) ↔ <em>Deceitful / Evasive</em> (কপট)</p></div>`,
      tips: "Huge DU Trap: 'Disinterested' does NOT mean bored—it means IMPARTIAL/UNBIASED (নিরপেক্ষ)!"
    },
    mcqs: [
      {
        question: "What is the closest SYNONYM of 'Ephemeral'?",
        options: ["Eternal", "Transitory", "Monumental", "Rigid"],
        answer: 1,
        explanation: "'Ephemeral' means lasting for a very short time, so 'Transitory' is its synonym."
      },
      {
        question: "Choose the correct ANTONYM of 'Mitigate':",
        options: ["Alleviate", "Pacify", "Aggravate", "Lessen"],
        answer: 2,
        explanation: "'Mitigate' means to make less severe; its opposite is 'Aggravate' (to make worse)."
      },
      {
        question: "What does 'Disinterested' mean in formal English?",
        options: [
          "Bored and apathetic",
          "Impartial and unbiased",
          "Lazy and careless",
          "Angry and hostile"
        ],
        answer: 1,
        explanation: "'Disinterested' means having no personal stake, hence impartial/unbiased; 'uninterested' means bored."
      },
      {
        question: "Choose the SYNONYM of 'Candid':",
        options: ["Deceptive", "Frank", "Timid", "Vague"],
        answer: 1,
        explanation: "'Candid' means truthful, straightforward, and frank."
      },
      {
        question: "What is the ANTONYM of 'Gregarious'?",
        options: ["Sociable", "Affable", "Reclusive", "Talkative"],
        answer: 2,
        explanation: "'Gregarious' means fond of company/sociable; 'Reclusive' means preferring solitude."
      },
      {
        question: "Choose the SYNONYM of 'Ubiquitous':",
        options: ["Scarce", "Omnipresent", "Hidden", "Ancient"],
        answer: 1,
        explanation: "'Ubiquitous' means present, appearing, or found everywhere ('Omnipresent')."
      },
      {
        question: "What is the ANTONYM of 'Lucid'?",
        options: ["Clear", "Transparent", "Obscure", "Bright"],
        answer: 2,
        explanation: "'Lucid' means clear and easy to understand; its antonym is 'Obscure' (unclear/vague)."
      },
      {
        question: "Choose the SYNONYM of 'Erudite':",
        options: ["Ignorant", "Scholarly", "Foolish", "Reckless"],
        answer: 1,
        explanation: "'Erudite' means having or showing great knowledge or learning ('Scholarly')."
      },
      {
        question: "What is the ANTONYM of 'Benevolent'?",
        options: ["Kind", "Generous", "Malevolent", "Charitable"],
        answer: 2,
        explanation: "'Benevolent' (well-meaning/kind) is the opposite of 'Malevolent' (wishing evil to others)."
      },
      {
        question: "Choose the SYNONYM of 'Obsolete':",
        options: ["Modern", "Outdated", "Essential", "Durable"],
        answer: 1,
        explanation: "'Obsolete' means no longer produced or used; out of date."
      },
      {
        question: "What does 'Parsimonious' mean?",
        options: [
          "Extremely generous with money",
          "Unwilling to spend money",
          "Excessively talkative in company",
          "Remarkably brave in danger"
        ],
        answer: 1,
        explanation: "'Parsimonious' means excessively frugal or stingy."
      },
      {
        question: "Choose the ANTONYM of 'Ambiguous':",
        options: ["Vague", "Doubtful", "Explicit", "Cryptic"],
        answer: 2,
        explanation: "'Ambiguous' means open to more than one interpretation (unclear); 'Explicit' means stated clearly and in detail."
      },
      {
        question: "What is the SYNONYM of 'Alacrity'?",
        options: ["Reluctance", "Eagerness", "Laziness", "Sorrow"],
        answer: 1,
        explanation: "'Alacrity' means brisk and cheerful readiness/eagerness."
      },
      {
        question: "Choose the ANTONYM of 'Magnanimous':",
        options: ["Noble", "Forgiving", "Petty", "Generous"],
        answer: 2,
        explanation: "'Magnanimous' means generous and forgiving; its opposite is 'Petty' (small-minded)."
      },
      {
        question: "What does 'Eulogy' mean?",
        options: [
          "A harsh public criticism of someone",
          "A speech praising someone after death",
          "A short tragic poem about loss",
          "A newly proposed scientific research theory"
        ],
        answer: 1,
        explanation: "'Eu-' (good) + '-logy' (speech) = a speech of high praise."
      }
    ]
  },

  mod_en_19: {
    extraLectureSlide: {
      badgeText: "Adjectives, Adverbs & Degree",
      title: "Adjectives, Adverbs & Comparison Traps (DU Special)",
      subtitle: "Double Comparatives, 'Hard vs Hardly', 'Late vs Lately' & Illogical Comparisons",
      highlights: [
        "Illogical Comparison Trap: Compare apples to apples! Wrong: 'The climate of Dhaka is hotter than Sylhet.' Right: 'The climate of Dhaka is hotter than THAT OF Sylhet' (or 'Sylhet's').",
        "The 'Double Comparative' Structure: 'The + comparative..., the + comparative...' ('The more you read, the more you learn' — NOT 'More you read...').",
        "Comparative of Two: When comparing TWO items, use 'THE + comparative' ('She is THE taller of the two sisters' — NOT 'tallest'!).",
        "Adverb Traps: Hard (কঠোরভাবে) vs Hardly (কদাচিৎ/প্রায় না); Late (দেরিতে) vs Lately (সম্প্রতি); High (উঁচুতে) vs Highly (অত্যন্ত)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Absolute Adjectives (No Comparative/Superlative!):</strong> <em>Unique, Perfect, Complete, Universal, Dead, Empty, Round, Square, Supreme</em>. You CANNOT say 'more unique' or 'most perfect'! Also remember: <em>Elder/Eldest</em> is for family members only ('my elder brother', never 'elder than'—use 'older than'!).</p></div>`,
      tips: "DU Favorite: 'He is TOO weak TO walk' (negative) vs 'He is VERY weak' (never use 'too' just to mean 'very'!)"
    },
    mcqs: [
      {
        question: "Choose the grammatically correct comparison:",
        options: [
          "The population of Dhaka is much larger than Chattogram.",
          "The population of Dhaka is larger than that of Chattogram.",
          "The population of Dhaka is more larger than Chattogram.",
          "The population of Dhaka is the largest than Chattogram."
        ],
        answer: 1,
        explanation: "We must compare 'population' with 'population' ('that of Chattogram'), not with the city 'Chattogram' itself."
      },
      {
        question: "'Of the two sisters, Rina is _____.'",
        options: ["tallest", "the tallest", "taller", "the taller"],
        answer: 3,
        explanation: "When comparing exactly two items with 'of the two', use 'the + comparative' ('the taller')."
      },
      {
        question: "'_____ you practice, _____ you will become.'",
        options: [
          "More / better",
          "The more / the better",
          "The most / the best",
          "More / the better"
        ],
        answer: 1,
        explanation: "The proportional comparative structure requires 'The + comparative..., the + comparative...'."
      },
      {
        question: "'He works _____, yet he _____ earns enough to support his family.'",
        options: [
          "hardly / hard",
          "hard / hardly",
          "hard / hard",
          "hardly / hardly"
        ],
        answer: 1,
        explanation: "'Hard' (adverb) = diligently; 'hardly' = scarcely/almost not at all."
      },
      {
        question: "Which sentence is INCORRECT because of an absolute adjective?",
        options: [
          "This old oil painting is truly unique.",
          "Her final written answer was completely wrong.",
          "This is the most unique design around.",
          "The drawn circle is quite perfectly round."
        ],
        answer: 2,
        explanation: "'Unique' is an absolute adjective (one of a kind) and cannot take 'more' or 'most'."
      },
      {
        question: "'She is _____ than her cousin.'",
        options: ["elder", "older", "eldest", "more old"],
        answer: 1,
        explanation: "'Elder' is never followed by 'than' and is used only within the immediate family; use 'older than'."
      },
      {
        question: "Identify the sentence where 'fast' is used as an ADVERB:",
        options: [
          "He is a fast runner.",
          "They observed a fast on Monday.",
          "The train is running very fast.",
          "She has a fast car."
        ],
        answer: 2,
        explanation: "'Fast' modifies the verb 'is running', so it is an adverb (there is no word 'fastly')."
      },
      {
        question: "'Have you seen any good movies _____?'",
        options: ["late", "lately", "later", "latest"],
        answer: 1,
        explanation: "'Lately' means recently (used with Present Perfect), whereas 'late' means after the expected time."
      },
      {
        question: "'This box is _____ heavy for me to lift.'",
        options: ["very", "too", "so", "much"],
        answer: 1,
        explanation: "'Too + adjective + to + V1' expresses excess leading to a negative result (cannot lift)."
      },
      {
        question: "Which word is an ADJECTIVE despite ending in '-ly'?",
        options: ["Quickly", "Friendly", "Carefully", "Slowly"],
        answer: 1,
        explanation: "Noun + '-ly' (friendly, motherly, cowardly, lonely) forms an ADJECTIVE, not an adverb!"
      },
      {
        question: "'He behaved with me in a _____ manner.'",
        options: ["friendly", "friend", "friendlily", "friends"],
        answer: 0,
        explanation: "Because 'friendly' is an adjective, we use 'in a friendly manner/way' instead of an adverb."
      },
      {
        question: "'The committee spoke _____ of his achievements.'",
        options: ["high", "highly", "higher", "height"],
        answer: 1,
        explanation: "'Highly' means 'with great praise/at a high level', whereas 'high' refers to physical elevation."
      },
      {
        question: "Choose the correct order of adjectives: 'She bought a _____ bag.'",
        options: [
          "leather small black",
          "black small leather",
          "small black leather",
          "small leather black"
        ],
        answer: 2,
        explanation: "OSASCOMP order: Size ('small') -> Color ('black') -> Material ('leather')."
      },
      {
        question: "'No other metal is as _____ as gold.'",
        options: ["precious", "more precious", "most precious", "preciousest"],
        answer: 0,
        explanation: "'As + positive degree + as' requires the base adjective ('precious')."
      },
      {
        question: "'This book is _____ interesting than the previous one.'",
        options: ["very", "much more", "more much", "so"],
        answer: 1,
        explanation: "Use 'much' (never 'very') to modify a comparative adjective ('much more interesting')."
      }
    ]
  },

  mod_en_20: {
    extraLectureSlide: {
      badgeText: "Connectors & Transformations",
      title: "Conjunctions, Connectors & Simple-Complex-Compound Matrix",
      subtitle: "Converting Between Simple, Complex & Compound Without Changing Meaning",
      highlights: [
        "Contrast Triplet: Simple = In spite of / Despite + Noun/V-ing | Complex = Though / Although + Clause | Compound = ... but / yet ...",
        "Reason Triplet: Simple = Because of / Owing to + Noun/V-ing | Complex = Since / As / Because + Clause | Compound = ... and / so / therefore ...",
        "Condition (Negative) Triplet: Simple = Without + V-ing | Complex = If...not / Unless + Clause | Compound = V1 (Imperative) + OR + Future Clause ('Read or you will fail').",
        "Too...To Triplet: Simple = too + adj + to + V1 | Complex = so + adj + that + S + cannot/could not + V1 | Compound = very + adj + and + S + cannot + V1."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Conjunction Traps:</strong><br>• <em>Although / Though</em> is NEVER followed by <em>but</em>! Use a comma or 'yet' ('Although he is poor, he is honest' — NOT 'Although he is poor, but he is honest').<br>• <em>Because</em> (conjunction + clause) vs <em>Because of</em> (preposition + noun phrase).<br>• <em>While</em> (simultaneous/contrast) vs <em>During</em> (preposition + noun).</p></div>`,
      tips: "DU Golden Rule: Simple = 1 finite verb; Complex = 1 main clause + ≥1 subordinate clause; Compound = ≥2 main clauses joined by FANBOYS!"
    },
    mcqs: [
      {
        question: "Transform into a Simple sentence: 'Though he worked hard, he could not succeed.'",
        options: [
          "He worked hard, but he could not succeed.",
          "In spite of working hard, he could not succeed.",
          "Despite of working hard, he could not succeed.",
          "Because of working hard, he could not succeed."
        ],
        answer: 1,
        explanation: "'In spite of + V-ing' (or 'Despite + V-ing', never 'Despite of') converts a 'Though' complex sentence into a Simple sentence."
      },
      {
        question: "Which sentence is grammatically CORRECT?",
        options: [
          "Although he is rich, but he is unhappy.",
          "Though it rained heavily, yet we went out.",
          "Because of it was raining, we stayed home.",
          "Despite he was ill, he attended the class."
        ],
        answer: 1,
        explanation: "'Although/Though' cannot be paired with 'but', though 'yet' (or a simple comma) is acceptable. 'Because of' and 'Despite' cannot take a full clause."
      },
      {
        question: "Transform into a Complex sentence: 'He is too weak to walk.'",
        options: [
          "He is very weak and he cannot walk.",
          "He is so weak that he cannot walk.",
          "Because of his weakness, he cannot walk.",
          "He is weak enough to walk."
        ],
        answer: 1,
        explanation: "'Too...to' becomes 'so + adj + that + S + cannot + V1' in a Complex sentence."
      },
      {
        question: "Transform into a Compound sentence: 'If you do not hurry, you will miss the train.'",
        options: [
          "Without hurrying, you will miss the train.",
          "Hurry up, or you will miss the train.",
          "Unless you hurry, you will miss the train.",
          "Hurry up and you will miss the train."
        ],
        answer: 1,
        explanation: "A negative condition ('If you do not...') converts to an imperative + 'or' + result in a Compound sentence."
      },
      {
        question: "Identify the Compound sentence:",
        options: [
          "When the bell rang, the students left.",
          "Hearing the bell, the students left.",
          "The bell rang, and the students left.",
          "Because the bell rang, the students left."
        ],
        answer: 2,
        explanation: "Two independent clauses joined by the coordinating conjunction 'and' form a Compound sentence."
      },
      {
        question: "'_____ the heavy traffic, we arrived on time.'",
        options: ["Although", "Even though", "Despite", "However"],
        answer: 2,
        explanation: "'The heavy traffic' is a noun phrase (no verb), so the preposition 'Despite' is required."
      },
      {
        question: "Transform into Simple: 'I saw a bird that was flying in the sky.'",
        options: [
          "I saw a bird and it was flying in the sky.",
          "I saw a bird flying in the sky.",
          "I saw a bird which flies in the sky.",
          "When I looked up, I saw a bird."
        ],
        answer: 1,
        explanation: "Reducing the relative clause 'that was flying' to the participle 'flying' makes it a Simple sentence with one finite verb ('saw')."
      },
      {
        question: "Which connector shows CAUSE or REASON before a noun phrase?",
        options: ["Since", "Because", "Owing to", "Therefore"],
        answer: 2,
        explanation: "'Owing to' (like 'because of' and 'due to') is a prepositional phrase used before a noun phrase."
      },
      {
        question: "Transform into Complex: 'Work hard to succeed in life.'",
        options: [
          "Work hard and you will succeed in life.",
          "Work hard so that you may succeed in life.",
          "By working hard, you will soon succeed in life.",
          "Working hard always leads to great success in life."
        ],
        answer: 1,
        explanation: "Infinitive of purpose ('to succeed') becomes 'so that + subject + may/can + V1' in a Complex sentence."
      },
      {
        question: "'_____ he was exhausted, he kept working until midnight.'",
        options: ["Because", "Therefore", "Even though", "Despite"],
        answer: 2,
        explanation: "'He was exhausted' is a full clause contrasting with 'he kept working', so 'Even though' is correct."
      },
      {
        question: "Identify the Simple sentence:",
        options: [
          "He confessed that he was guilty.",
          "He confessed his own guilt.",
          "He was guilty, and he confessed.",
          "Since he was guilty, he confessed."
        ],
        answer: 1,
        explanation: "'He confessed his guilt' has only one subject and one finite verb ('confessed'), making it Simple."
      },
      {
        question: "'Scarcely had we left _____ it started pouring.'",
        options: ["than", "when", "then", "while"],
        answer: 1,
        explanation: "'Scarcely' pairs with 'when'."
      },
      {
        question: "Which sentence uses 'not only...but also' correctly?",
        options: [
          "Not only he plays cricket, but also football.",
          "He plays not only cricket but also football.",
          "He not only plays cricket, but also he plays.",
          "He plays not only cricket, as well as football."
        ],
        answer: 1,
        explanation: "Placing 'not only' right before 'cricket' keeps it parallel with 'but also football'."
      },
      {
        question: "Transform into Complex: 'Tell me the time of his arrival.'",
        options: [
          "Tell me when he will arrive.",
          "Tell me about his arrival time.",
          "He will arrive, tell me the time.",
          "Tell me at his arrival."
        ],
        answer: 0,
        explanation: "Expanding the noun phrase 'the time of his arrival' into a noun clause ('when he will arrive') creates a Complex sentence."
      },
      {
        question: "Which of the following is NOT a coordinating conjunction (FANBOYS)?",
        options: ["For", "Nor", "Yet", "Although"],
        answer: 3,
        explanation: "FANBOYS = For, And, Nor, But, Or, Yet, So. 'Although' is a subordinating conjunction."
      }
    ]
  }
};
