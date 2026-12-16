// Batch 4A: English (mod_en_01 to mod_en_10)
// Adds 5th deep-dive lecture slide + 15 unique, confusing/analytical MCQs per module

module.exports = {
  mod_en_01: {
    extraLectureSlide: {
      badgeText: "DU Trap Matrix",
      title: "Noun & Uncountable Matrix: Top DU Admission Confusions",
      subtitle: "Countable vs Uncountable Equivalents, Determiners & Collective Nouns",
      highlights: [
        "Uncountable Trap Pairs: Information (not informations), Advice (a piece of advice), Furniture (an item of furniture), Scenery, Poetry (poems = countable), Luggage/Baggage, Equipment, Traffic, Machinery, Bread (a loaf of bread).",
        "Determiner Split: Countable = many, few, a few, fewer, a number of; Uncountable = much, little, a little, less, an amount of. ('Fewer' vs 'Less' is a classic DU error-detection trap!)",
        "Plural-Looking Singulars: News, Physics, Mathematics, Economics, Politics, Ethics, Measles, Mumps, Billiards, Gallows -> ALWAYS take a singular verb.",
        "Singular-Looking Plurals: Cattle, Police, People, Folk, Poultry, Vermin, Gentry, Clergy -> ALWAYS take a plural verb ('The cattle are grazing')."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>DU High-Yield Tip:</strong> Be careful with nouns that change meaning in plural form: <em>Wood</em> (কাঠ) vs <em>Woods</em> (বন), <em>Good</em> (ভালো) vs <em>Goods</em> (পণ্য), <em>Work</em> (কাজ - uncountable) vs <em>Works</em> (সাহিত্যকর্ম বা কারখানা), <em>Advice</em> (উপদেশ) vs <em>Advices</em> (বাণিজ্যিক সংবাদ)। Also: <em>Hundred, Thousand, Dozen, Score</em> do NOT take '-s' after a definite number ('two dozen eggs', NOT 'two dozens eggs'), but DO take '-s' before 'of' ('dozens of eggs').</p></div>`,
      tips: "Remember: 'A number of + plural noun + PLURAL verb', whereas 'The number of + plural noun + SINGULAR verb'!"
    },
    mcqs: [
      {
        question: "Which of the following sentences is grammatically correct?",
        options: [
          "He gave me many valuable advices about the admission exam.",
          "The sceneries of Cox's Bazar are truly breathtaking today.",
          "She bought two loaves of bread and a piece of furniture.",
          "All the luggages were carefully checked at the Dhaka airport."
        ],
        answer: 2,
        explanation: "'Advice', 'scenery', and 'luggage' are uncountable nouns and cannot take plural '-s' or 'many'. Counting requires unit nouns like 'two loaves of bread' and 'a piece of furniture'."
      },
      {
        question: "Choose the correct sentence regarding 'few' and 'little':",
        options: [
          "There is few hope of his recovery because he is in a coma.",
          "There is little hope of his recovery because he is in a coma.",
          "We have a few milk left in the fridge for making hot tea.",
          "There are less students in the class today than there were yesterday."
        ],
        answer: 1,
        explanation: "'Hope' is uncountable here, so 'little' (meaning almost none) is correct. 'Students' is countable, so it requires 'fewer', not 'less'."
      },
      {
        question: "'The cattle _____ grazing in the field, while the news _____ spreading fast.' Fill in the blanks:",
        options: [
          "is / are",
          "are / is",
          "was / were",
          "is / is"
        ],
        answer: 1,
        explanation: "'Cattle' is a singular-looking plural noun taking a plural verb ('are'), whereas 'news' is a plural-looking singular noun taking a singular verb ('is')."
      },
      {
        question: "Identify the correct sentence:",
        options: [
          "I need three dozens eggs for baking the big cake.",
          "Dozens of people was injured in the sudden road accident.",
          "He bought five dozen pencils and hundreds of notebooks.",
          "Two hundreds students attended the afternoon academic seminar."
        ],
        answer: 2,
        explanation: "Numerical nouns (dozen, hundred, thousand) do not take '-s' after a specific number ('five dozen'), but take '-s' before 'of' ('hundreds of notebooks')."
      },
      {
        question: "In which sentence is 'work' used as a countable noun meaning 'literary or artistic creation'?",
        options: [
          "I have a lot of work to finish tonight before sleeping.",
          "She is currently looking for a good work in Dhaka city.",
          "The complete works of Rabindranath Tagore are in the library.",
          "Hard work always pays off in every stage of human life."
        ],
        answer: 2,
        explanation: "'Work' meaning labor/job is uncountable, but 'works' in plural refers to literary/artistic creations or a factory."
      },
      {
        question: "Which of the following nouns is ALWAYS uncountable in standard English?",
        options: ["Poem", "Machinery", "Machine", "Song"],
        answer: 1,
        explanation: "'Machinery', 'poetry', 'scenery', and 'equipment' are uncountable, whereas 'machine', 'poem', and 'song' are countable."
      },
      {
        question: "Choose the correct option: 'The jury _____ divided in their opinions.'",
        options: ["was", "is", "were", "has been"],
        answer: 2,
        explanation: "Collective nouns (jury, committee, family) take a plural verb ('were') when the members act individually or disagree ('their opinions')."
      },
      {
        question: "What does the plural noun 'woods' mean compared to 'wood'?",
        options: [
          "Pieces of timber",
          "A small forest",
          "Wooden furniture",
          "Firewood"
        ],
        answer: 1,
        explanation: "'Wood' (uncountable) means timber, while 'woods' (plural) means a forest."
      },
      {
        question: "'Mathematics _____ my favorite subject, but his mathematics _____ very weak.' Fill in the blanks:",
        options: [
          "is / is",
          "are / are",
          "is / are",
          "are / is"
        ],
        answer: 2,
        explanation: "As an academic subject, 'Mathematics' is singular ('is'). When preceded by a possessive ('his mathematics' = mathematical skills/calculations), it takes a plural verb ('are')."
      },
      {
        question: "Which sentence uses 'a number of' and 'the number of' correctly?",
        options: [
          "A number of students was absent from the morning English class today.",
          "The number of applicants have increased sharply in this academic year.",
          "A number of students were absent, and the number of dropouts is rising.",
          "The number of private cars are causing severe traffic jam in Dhaka."
        ],
        answer: 2,
        explanation: "'A number of + plural noun' takes a plural verb ('were'), whereas 'The number of + plural noun' takes a singular verb ('is')."
      },
      {
        question: "Identify the abstract noun in the following list:",
        options: ["Soldier", "Brotherhood", "Fleet", "Iron"],
        answer: 1,
        explanation: "'Brotherhood' is an abstract noun (quality/state); 'soldier' is common, 'fleet' is collective, and 'iron' is material."
      },
      {
        question: "Which of the following is an example of a Material Noun used as a Common Noun?",
        options: [
          "Gold is a very precious yellow metal.",
          "The wedding ring is made of pure gold.",
          "He threw a stone at the stray dog.",
          "Pure water has neither color nor taste."
        ],
        answer: 2,
        explanation: "'Stone' as a substance is material, but 'a stone' (an individual countable object) functions as a common noun."
      },
      {
        question: "Choose the correct sentence:",
        options: [
          "He gave me an important information yesterday.",
          "She has much close friends living in London.",
          "There is little water left in the bottle.",
          "I have fewer money in my pocket than you."
        ],
        answer: 2,
        explanation: "'Water' is uncountable so 'little' is correct; 'information' cannot take 'an', 'friends' requires 'many', and 'money' requires 'less'."
      },
      {
        question: "What is the noun form of the verb 'vary'?",
        options: ["Various", "Variety", "Variously", "Varied"],
        answer: 1,
        explanation: "'Variety' (or 'variation') is the noun form; 'various' and 'varied' are adjectives, and 'variously' is an adverb."
      },
      {
        question: "Which of the following plural forms is INCORRECT?",
        options: ["Phenomena", "Criteria", "Datas", "Analyses"],
        answer: 2,
        explanation: "'Data' is already the plural of 'datum' (and often used as uncountable in modern English); 'datas' is always incorrect."
      }
    ]
  },

  mod_en_02: {
    extraLectureSlide: {
      badgeText: "DU Pronoun Traps",
      title: "Pronouns: Case Order (2-3-1 vs 1-2-3), Who/Whom & Relative Traps",
      subtitle: "Pronoun-Antecedent Agreement & Case After 'Than / As / But'",
      highlights: [
        "Pronoun Order: Positive/neutral context = 2-3-1 ('You, he, and I are friends'). Negative/confession context = 1-2-3 ('I, you, and he are guilty').",
        "Subjective vs Objective Case: After 'It is / It was' use subjective case ('It is I who am responsible'). After prepositions (between, among, except, like, let) use objective case ('Between you and me', 'Let him and me go').",
        "Who vs Whom Hack: Substitute 'he/him' in the clause. If 'he' fits -> 'who'; if 'him' fits -> 'whom'. Watch out for parenthetical clauses like 'who I think is honest' (Ignore 'I think' -> 'he is honest' -> 'who'!).",
        "One's vs His: 'One must do ONE'S duty' (NEVER 'his duty'!). Whereas 'Everyone/Each/Everybody must do HIS or HER duty'."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Relative Pronoun Rule:</strong> The verb after 'who/which/that' agrees with its immediate antecedent: 'It is I who <strong>am</strong> to blame.' / 'He is one of the boys who <strong>were</strong> absent.' (Wait: 'He is <em>the only one</em> of the boys who <strong>was</strong> absent'!). Also: 'That' is preferred after superlatives, 'all', 'only', 'same', and 'nothing'.</p></div>`,
      tips: "Classic DU Trap: 'Between you and me' (NOT 'between you and I'!), because 'between' is a preposition."
    },
    mcqs: [
      {
        question: "Choose the grammatically correct sentence:",
        options: [
          "I, you, and he will attend the wedding ceremony.",
          "You, he, and I will attend the wedding ceremony.",
          "He, you, and I will attend the wedding ceremony.",
          "You, I, and he will attend the wedding ceremony."
        ],
        answer: 1,
        explanation: "In a positive/neutral sentence, the standard pronoun order is 2nd person (You), 3rd person (he), 1st person (I): 2-3-1."
      },
      {
        question: "Fill in the blank: 'The man _____ I thought was my friend deceived me.'",
        options: ["whom", "who", "whose", "which"],
        answer: 1,
        explanation: "Ignore the parenthetical clause 'I thought'. The subject of 'was my friend' is needed ('he was my friend'), so 'who' is correct."
      },
      {
        question: "Identify the correct sentence using the indefinite pronoun 'one':",
        options: [
          "One should always keep his promise.",
          "One should always keep their promise.",
          "One should always keep one's promise.",
          "One should always keep ones promise."
        ],
        answer: 2,
        explanation: "When 'one' is used as an indefinite pronoun subject, its possessive form must be 'one's' (with apostrophe), never 'his' or 'their'."
      },
      {
        question: "'Between you and _____, the rumor is completely false.' Choose the right pronoun:",
        options: ["I", "me", "mine", "myself"],
        answer: 1,
        explanation: "'Between' is a preposition, so it must be followed by the objective case 'me' (and 'you')."
      },
      {
        question: "'She is one of the students who _____ selected for the scholarship.'",
        options: ["was", "has been", "were", "is"],
        answer: 2,
        explanation: "The antecedent of 'who' is the plural noun 'students', so the verb must be plural ('were')."
      },
      {
        question: "'She is the only one of the students who _____ selected for the scholarship.'",
        options: ["were", "are", "was", "have been"],
        answer: 2,
        explanation: "Because of 'the only one', the antecedent of 'who' is singular ('one'), requiring the singular verb 'was'."
      },
      {
        question: "Which sentence is correct?",
        options: [
          "It is me who am responsible for this.",
          "It is I who is responsible for this.",
          "It is I who am responsible for this.",
          "It is I who are responsible for this."
        ],
        answer: 2,
        explanation: "After 'It is', formal grammar requires the subjective case 'I', and the verb after 'who' agrees with 'I' -> 'am'."
      },
      {
        question: "Choose the correct sentence with reflexive pronouns:",
        options: [
          "Myself and Rahim went to the market.",
          "He absented from the meeting yesterday.",
          "She availed herself of the opportunity.",
          "The manager gave the bonus to myself."
        ],
        answer: 2,
        explanation: "Verbs like 'avail', 'absent', 'enjoy', and 'pride' require a reflexive pronoun when used without another object. Reflexives cannot replace subject/object pronouns alone."
      },
      {
        question: "Select the correct comparison: 'He is taller than _____.'",
        options: ["me", "I", "myself", "mine"],
        answer: 1,
        explanation: "In formal written grammar (and DU tests), 'than' is a conjunction followed by the subjective case 'I' (meaning 'than I am')."
      },
      {
        question: "Fill in the blank: 'Each of the girls must bring _____ own textbook.'",
        options: ["their", "her", "hers", "our"],
        answer: 1,
        explanation: "'Each' is singular; since the group is 'the girls', the singular feminine possessive 'her' is required."
      },
      {
        question: "Which relative pronoun is preferred after 'All', 'Nothing', and superlatives?",
        options: ["Who", "Which", "That", "Whom"],
        answer: 2,
        explanation: "In formal English, 'that' is preferred after 'all', 'nothing', 'only', 'the same', and superlative adjectives ('All that glitters is not gold')."
      },
      {
        question: "'_____ of the two sisters is more intelligent?'",
        options: ["Who", "Which", "Whom", "Whose"],
        answer: 1,
        explanation: "When selecting from a specific, limited group ('of the two sisters'), 'Which' is used instead of 'Who'."
      },
      {
        question: "Identify the sentence with a Reciprocal Pronoun:",
        options: [
          "He accidentally hurt himself while playing football outside.",
          "The two brothers helped each other during the crisis.",
          "This is the exact book that I bought from Nilkhet.",
          "Somebody knocked loudly at the front door last night."
        ],
        answer: 1,
        explanation: "'Each other' (for two) and 'one another' (for more than two) are reciprocal pronouns."
      },
      {
        question: "Choose the correct pronoun order when confessing guilt or blame:",
        options: [
          "You, I, and he are to blame for the loss.",
          "I, you, and he are to blame for the loss.",
          "He, you, and I are to blame for the loss.",
          "You, he, and I are to blame for the loss."
        ],
        answer: 1,
        explanation: "When admitting guilt, fault, or a negative action ('to blame'), the pronoun order is 1-2-3 ('I, you, and he')."
      },
      {
        question: "'Let _____ finish the task before sunset.'",
        options: ["he and I", "him and I", "he and me", "him and me"],
        answer: 3,
        explanation: "'Let' is a transitive verb/preposition-like introducer taking objective pronouns: 'Let him and me'."
      }
    ]
  },

  mod_en_03: {
    extraLectureSlide: {
      badgeText: "Verb & Verbal Matrix",
      title: "Finite vs Non-Finite, Linking Verbs & Gerund vs Participle",
      subtitle: "How to Distinguish Gerunds, Participles & Infinitives in Seconds",
      highlights: [
        "Gerund (Verb+ing acting as NOUN): Subject/Object/After Preposition/After Possessive ('My going there', NOT 'Me going there'). Ask 'WHAT?' -> Gerund!",
        "Present Participle (Verb+ing acting as ADJECTIVE): Modifies a noun ('a rolling stone', 'a barking dog'). Ask 'WHAT KIND / WHICH?' -> Participle!",
        "Linking Verbs (be, become, seem, appear, look, feel, smell, taste, sound, remain, stay, grow): Followed by an ADJECTIVE, not an adverb! ('The soup tastes delicious', NOT 'deliciously'; 'She looks sad', NOT 'sadly').",
        "Verbs Followed by Gerund Only: enjoy, avoid, mind, finish, suggest, admit, deny, practice, risk, postpone, can't help, look forward to, with a view to, used to (with be/get)."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>DU Classic Comparison:</strong> <em>Walking</em> is good for health (Gerund - Noun) vs I saw a <em>walking</em> stick (Gerund - stick FOR walking, compound noun!) vs I saw a <em>walking</em> man (Participle - a man who is walking!). Also: <em>Stop to smoke</em> (থামো ধূমপান করার জন্য) vs <em>Stop smoking</em> (ধূমপান ত্যাগ করো)!</p></div>`,
      tips: "Remember: After 'with a view to', 'look forward to', 'be used to', 'object to', 'addicted to', ALWAYS use V+ing (Gerund), NOT V1!"
    },
    mcqs: [
      {
        question: "In the sentence 'Swimming is a great exercise', the word 'Swimming' is a:",
        options: ["Present Participle", "Gerund", "Past Participle", "Finite Verb"],
        answer: 1,
        explanation: "'Swimming' acts as the subject (noun) of the sentence, so it is a Gerund."
      },
      {
        question: "Identify the underlined word in 'A rolling stone gathers no moss':",
        options: ["Gerund", "Verbal Noun", "Present Participle", "Infinitive"],
        answer: 2,
        explanation: "'Rolling' modifies the noun 'stone' (acting as an adjective), so it is a Present Participle."
      },
      {
        question: "Choose the correct sentence with linking verbs (smell, taste, feel):",
        options: [
          "The flowers smell sweetly in the morning garden.",
          "She felt badly about missing the evening concert.",
          "The ripe mangoes taste sourly after the heavy rain.",
          "The food smells delicious and tastes very good."
        ],
        answer: 3,
        explanation: "'Smell', 'taste', and 'feel' are linking verbs here, so they must be followed by adjectives ('delicious', 'good'), not adverbs."
      },
      {
        question: "Fill in the blank: 'We look forward to _____ you at the conference.'",
        options: ["meet", "meeting", "met", "have met"],
        answer: 1,
        explanation: "'Look forward to' ends with the preposition 'to', which must be followed by a gerund (V+ing): 'meeting'."
      },
      {
        question: "Which sentence uses a possessive before a gerund correctly?",
        options: [
          "I do not like him coming late every day.",
          "I do not like his coming late every day.",
          "I do not like he coming late every day.",
          "I do not like himself coming late every day."
        ],
        answer: 1,
        explanation: "A gerund ('coming') acts as a noun, so the pronoun preceding it must be in the possessive case ('his', not 'him')."
      },
      {
        question: "What is the difference between 'a sleeping child' and 'a sleeping car'?",
        options: [
          "'Sleeping child' uses a gerund, and 'sleeping car' uses a gerund too.",
          "'Sleeping child' uses a participle, and 'sleeping car' uses a participle too.",
          "'Sleeping child' uses a participle, while 'sleeping car' uses a gerund.",
          "'Sleeping child' uses a gerund, while 'sleeping car' uses a participle."
        ],
        answer: 2,
        explanation: "A child who is sleeping = Present Participle; a car meant for sleeping = Gerund."
      },
      {
        question: "'I could not help _____ at his silly joke.'",
        options: ["laugh", "to laugh", "laughing", "laughed"],
        answer: 2,
        explanation: "The expression 'cannot help / could not help' is always followed by a gerund (V+ing)."
      },
      {
        question: "Which verb is followed by an infinitive (to + V1) rather than a gerund?",
        options: ["Enjoy", "Avoid", "Refuse", "Suggest"],
        answer: 2,
        explanation: "'Refuse' takes an infinitive ('refused to go'), whereas 'enjoy', 'avoid', and 'suggest' take gerunds."
      },
      {
        question: "In 'The reading of history is instructive', 'reading' is a:",
        options: ["Present Participle", "Verbal Noun", "Finite Verb", "Past Participle"],
        answer: 1,
        explanation: "When a V+ing word is preceded by 'The' and followed by 'of' ('The + V-ing + of'), it is called a Verbal Noun."
      },
      {
        question: "'He stopped _____ a cigarette because his doctor advised him to quit.'",
        options: ["to smoke", "smoking", "smoke", "smoked"],
        answer: 1,
        explanation: "'Stop + gerund (smoking)' means to quit the habit; 'stop + infinitive (to smoke)' means to pause in order to smoke."
      },
      {
        question: "Identify the Finite Verb in: 'Having finished his homework, Rahim went to play cricket.'",
        options: ["Having", "finished", "went", "to play"],
        answer: 2,
        explanation: "'Went' is limited by tense (past) and subject (Rahim), making it the only Finite Verb. 'Having finished' and 'to play' are non-finite."
      },
      {
        question: "Choose the correct sentence distinguishing 'used to' and 'be used to':",
        options: [
          "He is used to wake up early.",
          "He used to waking up early.",
          "He is used to waking up early.",
          "He is use to waking up early."
        ],
        answer: 2,
        explanation: "'Be/get used to' (meaning accustomed to) takes a gerund ('waking'), whereas 'used to' (past habit) takes V1 ('wake')."
      },
      {
        question: "'Do you mind _____ the window?'",
        options: ["to close", "close", "closing", "closed"],
        answer: 2,
        explanation: "'Mind' is always followed by a gerund ('closing')."
      },
      {
        question: "Which of the following contains a Bare Infinitive?",
        options: [
          "I want to go home.",
          "Let him do the work.",
          "She promised to help me.",
          "Walking is healthy."
        ],
        answer: 1,
        explanation: "After verbs like 'let', 'make', 'see', 'hear', 'watch', the infinitive is used without 'to' ('do')—called a bare infinitive."
      },
      {
        question: "'Educating girls is essential for national development.' Here 'Educating' is:",
        options: ["Participle", "Gerund", "Infinitive", "Main verb"],
        answer: 1,
        explanation: "'Educating girls' is a gerund phrase acting as the subject of the verb 'is'."
      }
    ]
  },

  mod_en_04: {
    extraLectureSlide: {
      badgeText: "Tense & Sequence Matrix",
      title: "Tense Masterclass: 'Since' Bridge, 'By the Time' & Sequence Rules",
      subtitle: "High-Frequency DU Tense Structures & Common Time-Marker Traps",
      highlights: [
        "The 'Since' Bridge: Present Indefinite/Perfect + since + Past Indefinite ('It is ten years since I met him'). Past Indefinite + since + Past Perfect ('It was ten years since I had met him').",
        "Before & After: Past Perfect + before + Past Indefinite ('The patient had died before the doctor came'). Past Indefinite + after + Past Perfect ('The doctor came after the patient had died').",
        "By the time / By + Future Time: 'By the time + Present Indefinite, Future Perfect' ('By the time he arrives, we will have finished').",
        "No sooner... than / Hardly... when / Scarcely... when: ALWAYS Past Perfect (had + S + V3) in the first clause, and Past Indefinite (V2) in the second!"
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Stative Verbs Trap:</strong> Verbs of perception, emotion, and possession (<em>know, believe, understand, belong, own, resemble, love, hate, seem</em>) are NOT normally used in continuous (-ing) tenses: say 'I have known him for five years', NOT 'I have been knowing him'.</p></div>`,
      tips: "Remember: 'Just', 'already', 'yet', 'lately', 'recently', 'ever' -> Present Perfect; 'Yesterday', 'ago', 'last night', 'in 1971' -> Past Indefinite!"
    },
    mcqs: [
      {
        question: "Fill in the blank: 'It is five years since I last _____ him in Dhaka.'",
        options: ["see", "have seen", "saw", "had seen"],
        answer: 2,
        explanation: "When the clause before 'since' is in Present Indefinite ('It is five years'), the clause after 'since' must be in Past Indefinite ('saw')."
      },
      {
        question: "Choose the correct option: 'It was long since we _____ each other.'",
        options: ["met", "have met", "had met", "meet"],
        answer: 2,
        explanation: "When the clause before 'since' is in Past Indefinite ('It was long'), the clause after 'since' must be in Past Perfect ('had met')."
      },
      {
        question: "'No sooner had the teacher entered the class _____ the students stood up.'",
        options: ["when", "then", "than", "before"],
        answer: 2,
        explanation: "'No sooner' is always paired with 'than' (NOT 'when' or 'then'), while 'Hardly/Scarcely' is paired with 'when'."
      },
      {
        question: "'By next December, she _____ at this university for ten years.'",
        options: [
          "will have taught",
          "would be teaching",
          "will have been teaching",
          "has been teaching"
        ],
        answer: 2,
        explanation: "'By + future time' combined with duration ('for ten years') requires Future Perfect Continuous ('will have been teaching')."
      },
      {
        question: "Identify the grammatically correct sentence:",
        options: [
          "I am knowing him since 2018.",
          "I have been knowing him since 2018.",
          "I have known him since 2018.",
          "I knew him since 2018."
        ],
        answer: 2,
        explanation: "'Know' is a stative verb and cannot be used in continuous forms; with 'since 2018', Present Perfect ('have known') is required."
      },
      {
        question: "'The train _____ before we reached the station.'",
        options: ["left", "has left", "had left", "was leaving"],
        answer: 2,
        explanation: "Of two past actions, the earlier one (the train leaving) takes Past Perfect ('had left') before 'before'."
      },
      {
        question: "'He talks as if he _____ everything about the incident.'",
        options: ["knows", "knew", "had known", "has known"],
        answer: 1,
        explanation: "Present Indefinite + as if/as though -> Past Indefinite ('knew' or 'were'). Past Indefinite + as if -> Past Perfect ('had known')."
      },
      {
        question: "'He talked as though he _____ the entire incident himself.'",
        options: ["sees", "saw", "had seen", "has seen"],
        answer: 2,
        explanation: "Since the main verb 'talked' is in the Past Indefinite, the clause after 'as though' takes Past Perfect ('had seen')."
      },
      {
        question: "Choose the correct sentence with a definite past time marker ('in 2024'):",
        options: [
          "I have passed the HSC exam in 2024.",
          "I passed the HSC exam in 2024.",
          "I had passed the HSC exam in 2024.",
          "I was passing the HSC exam in 2024."
        ],
        answer: 1,
        explanation: "A specific finished past time marker ('in 2024', 'yesterday', 'ago') always requires Past Indefinite ('passed'), NOT Present Perfect."
      },
      {
        question: "'Wait here until I _____ back.'",
        options: ["will come", "came", "come", "am coming"],
        answer: 2,
        explanation: "Time clauses introduced by 'until', 'when', 'as soon as', 'before' use Present Indefinite ('come') to refer to the future."
      },
      {
        question: "'Scarcely had he reached the airport _____ the plane took off.'",
        options: ["than", "when", "after", "while"],
        answer: 1,
        explanation: "'Scarcely' and 'Hardly' always take 'when' (or 'before'), whereas 'No sooner' takes 'than'."
      },
      {
        question: "'I _____ my dinner yet.'",
        options: ["didn't finish", "haven't finished", "don't finish", "hadn't finished"],
        answer: 1,
        explanation: "'Yet' (in negative/interrogative sentences) is a classic marker for Present Perfect ('haven't finished')."
      },
      {
        question: "'While he _____ in the park, he found a lost wallet.'",
        options: ["walked", "was walking", "walks", "had walked"],
        answer: 1,
        explanation: "An ongoing past action interrupted by another past action uses Past Continuous ('was walking') after 'while'."
      },
      {
        question: "Which sentence expresses a universal truth or habitual fact correctly?",
        options: [
          "The teacher said that the earth moved round the sun.",
          "The teacher said that the earth moves round the sun.",
          "The teacher said that the earth is moving round the sun.",
          "The teacher says that the earth moved round the sun."
        ],
        answer: 1,
        explanation: "Universal truths remain in Present Indefinite ('moves') even when the reporting verb ('said') is in the past tense."
      },
      {
        question: "'It is high time we _____ our study habits.'",
        options: ["change", "changed", "have changed", "will change"],
        answer: 1,
        explanation: "'It is time / It is high time + subject' is always followed by the Past Indefinite ('changed') to express present urgency."
      }
    ]
  },

  mod_en_05: {
    extraLectureSlide: {
      badgeText: "SVA Golden Traps",
      title: "Subject-Verb Agreement: High-Frequency DU Traps",
      subtitle: "Additive Phrases, Correlatives, Fractions & 'One of' Structures",
      highlights: [
        "Additive Phrases (Ignore them!): 'with, together with, along with, as well as, in addition to, accompanied by, including' -> Verb agrees with the FIRST subject! ('The teacher, along with his students, IS present').",
        "Correlative Conjunctions: 'Either...or, Neither...nor, Not only...but also' -> Verb agrees with the NEAREST (second) subject! ('Neither the captain nor the players WERE ready').",
        "Fractions & Percentages: 'Half of / Two-thirds of / 40% of + NOUN' -> Verb agrees with the NOUN after 'of'! ('Two-thirds of the work IS done', 'Two-thirds of the apples ARE rotten').",
        "Money, Time, Distance & Weight: Treated as a single unit -> SINGULAR verb ('Fifty miles is a long distance', 'Ten thousand taka is a big amount')."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>More & Many Traps:</strong><br>• <em>Many a + singular noun + SINGULAR verb</em> ('Many a boy was present').<br>• <em>A great many + plural noun + PLURAL verb</em> ('A great many boys were present').<br>• <em>More than one + singular noun + SINGULAR verb</em> ('More than one student is absent').<br>• <em>Each / Every / No + singular noun + and + Each / Every + singular noun -> SINGULAR verb!</em> ('Every boy and every girl was given a prize').</p></div>`,
      tips: "Remember: 'The + Adjective' referring to a whole class of people (the rich, the poor, the blind, the virtuous) ALWAYS takes a PLURAL verb!"
    },
    mcqs: [
      {
        question: "'The CEO, along with her senior managers, _____ attending the summit.'",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "With additive phrases like 'along with', 'as well as', and 'together with', the verb agrees with the first subject ('The CEO' -> singular 'is')."
      },
      {
        question: "'Neither the students nor the teacher _____ aware of the sudden change.'",
        options: ["were", "are", "was", "have been"],
        answer: 2,
        explanation: "With 'Neither...nor', the verb agrees with the nearest subject ('the teacher' -> singular 'was')."
      },
      {
        question: "'Many a flower _____ born to blush unseen.'",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "'Many a + singular noun' always takes a singular verb ('is')."
      },
      {
        question: "'Two-thirds of the city _____ destroyed, and two-thirds of the citizens _____ homeless.'",
        options: [
          "were / was",
          "was / were",
          "was / was",
          "were / were"
        ],
        answer: 1,
        explanation: "After fractions, the verb agrees with the noun following 'of': 'city' is singular ('was'), while 'citizens' is plural ('were')."
      },
      {
        question: "'Every man, woman, and child _____ given a warm blanket.'",
        options: ["were", "are", "was", "have been"],
        answer: 2,
        explanation: "Subjects joined by 'and' preceded by 'each' or 'every' always take a singular verb ('was')."
      },
      {
        question: "'The rich _____ not always happy, though wealth _____ comfort.'",
        options: [
          "is / bring",
          "are / brings",
          "is / brings",
          "are / bring"
        ],
        answer: 1,
        explanation: "'The + adjective' ('The rich') denotes a plural class of people ('are'), whereas 'wealth' is uncountable/singular ('brings')."
      },
      {
        question: "'Fifty miles _____ a long distance to walk in one day.'",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "Expressions of distance, time, weight, or money denoting a single unit take a singular verb ('is')."
      },
      {
        question: "'The poet and philosopher _____ dead.' (Referring to one person)",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "When two nouns joined by 'and' share only ONE article ('The poet and philosopher'), they refer to the same person and take a singular verb ('is')."
      },
      {
        question: "'The poet and the philosopher _____ arrived at the venue.'",
        options: ["has", "is", "have", "was"],
        answer: 2,
        explanation: "Two separate articles ('The poet and the philosopher') indicate two different people, requiring a plural verb ('have')."
      },
      {
        question: "'More than one student _____ failed the test.'",
        options: ["have", "has", "were", "are"],
        answer: 1,
        explanation: "'More than one + singular noun' takes a singular verb ('has'). (Compare: 'More than two students have failed')."
      },
      {
        question: "'Bread and butter _____ my usual breakfast.'",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "Paired nouns representing a single idea or dish ('bread and butter', 'slow and steady', 'rice and curry') take a singular verb ('is')."
      },
      {
        question: "'There _____ a pen and two notebooks on the desk.'",
        options: ["are", "is", "were", "have been"],
        answer: 1,
        explanation: "In 'There + be' sentences, the verb agrees with the first noun following it ('a pen' -> singular 'is')."
      },
      {
        question: "'None of the information _____ accurate.'",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "'Information' is uncountable, so 'None of + uncountable noun' always takes a singular verb ('is')."
      },
      {
        question: "'A pair of trousers _____ hanging in the closet.'",
        options: ["are", "were", "is", "have been"],
        answer: 2,
        explanation: "Words like trousers, scissors, glasses are plural, but when preceded by 'A pair of', the subject is 'pair' (singular -> 'is')."
      },
      {
        question: "'Not only Rahim but also his friends _____ invited to the party.'",
        options: ["was", "is", "were", "has been"],
        answer: 2,
        explanation: "With 'Not only...but also', the verb agrees with the nearer subject ('his friends' -> plural 'were')."
      }
    ]
  },

  mod_en_06: {
    extraLectureSlide: {
      badgeText: "Right Form of Verbs Matrix",
      title: "Right Form of Verbs: Prepositions, Modals & Special Structures",
      subtitle: "Lest, Would that, Had better, Can't help & Prepositional Gerunds",
      highlights: [
        "Lest (... পাছে ভয় হয়): 'Lest + subject + SHOULD / MIGHT + V1' (NEVER use 'not' after lest!). Example: 'Walk fast lest you should miss the train.'",
        "Had better / Would rather + V1 (Bare Infinitive): NEVER use 'to' or V2 after 'had better'! Example: 'You had better go now' (NOT 'to go' or 'went').",
        "Would rather + Subject + V2: When 'would rather' has a DIFFERENT subject after it, use V2! Example: 'I would rather you went home now.'",
        "Cannot help / Feel like / Worth / Busy / Mind + V-ing: 'The book is worth reading', 'I feel like crying'."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Modal Perfects:</strong> <em>Should have + V3</em> (উচিত ছিল কিন্তু হয়নি), <em>Must have + V3</em> (নিশ্চয়ই ঘটেছিল), <em>Could have + V3</em> (পারত কিন্তু পারেনি)। Also watch out for <em>Prefer A to B</em>: 'I prefer walking <strong>to</strong> riding' (both must be gerunds or nouns!).</p></div>`,
      tips: "DU Trap: 'Would that I COULD fly!' (NOT 'would that I can'). And 'I wish I WERE a king' (always 'were', never 'was'!)."
    },
    mcqs: [
      {
        question: "'Walk carefully lest you _____ fall down.'",
        options: ["will", "should not", "should", "can"],
        answer: 2,
        explanation: "'Lest' is always followed by 'should' (or 'might') + V1, and never takes a negative word like 'not'."
      },
      {
        question: "'You had better _____ a doctor immediately.'",
        options: ["to consult", "consulted", "consult", "consulting"],
        answer: 2,
        explanation: "'Had better' is a modal-like expression always followed by the base form of the verb (V1) without 'to'."
      },
      {
        question: "'I would rather you _____ the truth right now.'",
        options: ["tell", "told", "to tell", "telling"],
        answer: 1,
        explanation: "When 'would rather' is followed by a new subject ('you'), the verb takes the Past Subjunctive form (V2 -> 'told') for present/future reference."
      },
      {
        question: "'This classic novel is definitely worth _____.'",
        options: ["to read", "read", "reading", "to be read"],
        answer: 2,
        explanation: "The adjective 'worth' is always followed by a gerund (V+ing): 'worth reading'."
      },
      {
        question: "'I prefer reading books _____ television.'",
        options: ["than watching", "to watch", "to watching", "than watch"],
        answer: 2,
        explanation: "'Prefer' takes the preposition 'to', and parallelism requires a gerund after 'to' ('prefer reading ... to watching')."
      },
      {
        question: "'Would that I _____ the wings of a dove!'",
        options: ["have", "had", "will have", "am having"],
        answer: 1,
        explanation: "'Would that' expresses an unreal wish in the present and takes Past Indefinite ('had' or 'could have')."
      },
      {
        question: "'She is bent on _____ her degree despite all obstacles.'",
        options: ["complete", "to complete", "completing", "completed"],
        answer: 2,
        explanation: "'Bent on' ends with a preposition ('on'), so it must be followed by a gerund ('completing')."
      },
      {
        question: "'The teacher made the students _____ the entire essay again.'",
        options: ["to write", "write", "writing", "wrote"],
        answer: 1,
        explanation: "Active causative 'make' takes a bare infinitive (V1 without 'to'): 'made the students write'."
      },
      {
        question: "'The students were made _____ the entire essay again.'",
        options: ["write", "to write", "writing", "wrote"],
        answer: 1,
        explanation: "In the PASSIVE voice, 'make' takes a full infinitive ('to + V1'): 'were made to write'."
      },
      {
        question: "'It is no use _____ over spilt milk.'",
        options: ["to cry", "cry", "crying", "cried"],
        answer: 2,
        explanation: "'It is no use / It is no good' is always followed by a gerund ('crying')."
      },
      {
        question: "'He speaks as if he _____ the boss of this company.'",
        options: ["is", "was", "were", "has been"],
        answer: 2,
        explanation: "Unreal comparison after 'as if / as though' requires 'were' (not 'was') for all subjects."
      },
      {
        question: "'Had I been there, I _____ have helped you.'",
        options: ["will", "would", "can", "shall"],
        answer: 1,
        explanation: "Inverted 3rd Conditional ('Had I been') requires 'would/could/might have + V3' in the main clause."
      },
      {
        question: "'She cannot help _____ when she sees a puppy.'",
        options: ["smile", "to smile", "smiling", "smiled"],
        answer: 2,
        explanation: "'Cannot help' + V+ing; compare 'cannot but' + V1 ('cannot but smile')."
      },
      {
        question: "'He _____ out just five minutes ago.'",
        options: ["has gone", "went", "had gone", "goes"],
        answer: 1,
        explanation: "'Ago' indicates a definite past time, so Past Indefinite ('went') must be used."
      },
      {
        question: "'The bridge is _____ at the moment.'",
        options: ["repairing", "being repaired", "repaired", "to repair"],
        answer: 1,
        explanation: "'At the moment' requires continuous tense, and since the bridge cannot repair itself, passive continuous ('being repaired') is needed."
      }
    ]
  },

  mod_en_07: {
    extraLectureSlide: {
      badgeText: "Conditionals & Inversions",
      title: "Conditionals Matrix: Zero, 1st, 2nd, 3rd, Mixed & Inversions",
      subtitle: "Omitting 'If' (Should / Were / Had) & 'Unless / Provided that' Traps",
      highlights: [
        "Zero Conditional (Fact/Science): If + Present Simple, Present Simple ('If you heat ice, it melts').",
        "1st Conditional (Real Future): If + Present Simple, will/can/may + V1 ('If it rains, I will stay').",
        "2nd Conditional (Unreal Present): If + Past Simple (were), would/could/might + V1 ('If I were you, I would accept it').",
        "3rd Conditional (Unreal Past): If + Past Perfect (had + V3), would/could/might + have + V3 ('If he had studied, he would have passed')."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Inversion (Without 'If'):</strong><br>• 1st: <em>Should you need help</em>, call me. (= If you should need help)<br>• 2nd: <em>Were I a bird</em>, I would fly. (= If I were a bird)<br>• 3rd: <em>Had he worked hard</em>, he would have succeeded. (= If he had worked hard)<br><strong>Mixed Conditional:</strong> Past unreal cause + Present result: 'If I <em>had taken</em> that job (past), I <em>would be</em> rich <strong>now</strong> (present).'</p></div>`,
      tips: "Trap Alert: 'Unless' means 'If not', so NEVER use 'not' in the 'unless' clause ('Unless you work hard', NOT 'Unless you don't work hard')!"
    },
    mcqs: [
      {
        question: "'If I _____ a million dollars, I would build a hospital in my village.'",
        options: ["have", "had", "had had", "would have"],
        answer: 1,
        explanation: "2nd Conditional (unreal present): 'If + S + V2 (had), S + would + V1 (would build)'."
      },
      {
        question: "'Had she informed me earlier, I _____ the meeting.'",
        options: [
          "would attend",
          "will have attended",
          "would have attended",
          "attended"
        ],
        answer: 2,
        explanation: "Inverted 3rd Conditional ('Had she informed') takes 'would have + V3' in the main clause."
      },
      {
        question: "'Were I the Prime Minister, I _____ corruption completely.'",
        options: [
          "will eradicate",
          "would eradicate",
          "would have eradicated",
          "eradicated"
        ],
        answer: 1,
        explanation: "Inverted 2nd Conditional ('Were I') requires 'would + V1' in the result clause."
      },
      {
        question: "Choose the correct Mixed Conditional sentence:",
        options: [
          "If you had listened to me, you would not be in trouble now.",
          "If you listened to me, you would not have been in trouble now.",
          "If you had listened to me, you will not be in trouble now.",
          "If you listen to me, you would not be in trouble now."
        ],
        answer: 0,
        explanation: "Past unreal condition ('had listened') affecting a present state ('now') uses 'would + V1' ('would not be') in the result clause."
      },
      {
        question: "'Unless you _____ harder, you will not succeed.'",
        options: ["don't work", "work", "worked", "will work"],
        answer: 1,
        explanation: "'Unless' already carries a negative meaning ('if not'), so the verb must be positive ('work') in Present Indefinite."
      },
      {
        question: "'_____ you need any further assistance, please do not hesitate to contact us.'",
        options: ["Were", "Should", "Had", "Did"],
        answer: 1,
        explanation: "Inverted 1st conditional ('Should + subject + V1') replaces 'If you need...'."
      },
      {
        question: "'If water reaches 100 degrees Celsius, it _____.'",
        options: ["will boil", "would boil", "boils", "boiled"],
        answer: 2,
        explanation: "Zero Conditional (scientific/universal fact) uses Present Indefinite in both clauses."
      },
      {
        question: "'But for your timely help, we _____ ruined.'",
        options: [
          "will be",
          "would be",
          "would have been",
          "are"
        ],
        answer: 2,
        explanation: "'But for' (= If it had not been for) in a past context triggers a 3rd conditional result: 'would have been'."
      },
      {
        question: "'Provided that the weather _____ fine, we will go on a picnic.'",
        options: ["will be", "is", "was", "were"],
        answer: 1,
        explanation: "'Provided that' (= If) introduces a 1st conditional clause, taking Present Indefinite ('is')."
      },
      {
        question: "'If he had not missed the flight, he _____ in London right now.'",
        options: [
          "would have been",
          "would be",
          "will be",
          "is"
        ],
        answer: 1,
        explanation: "Notice 'right now'—a mixed conditional where a past unreal event ('had not missed') leads to a present result ('would be')."
      },
      {
        question: "'What would you do if you _____ a wallet on the street?'",
        options: ["find", "found", "had found", "will find"],
        answer: 1,
        explanation: "2nd Conditional ('would you do') requires Past Indefinite ('found') in the 'if' clause."
      },
      {
        question: "'In case it _____, take an umbrella with you.'",
        options: ["will rain", "rains", "rained", "had rained"],
        answer: 1,
        explanation: "'In case' takes Present Indefinite ('rains') when referring to a possible future situation."
      },
      {
        question: "Which sentence is grammatically INCORRECT?",
        options: [
          "If I were you, I wouldn't do that.",
          "Had I known, I would have told you.",
          "If he will come, I will go.",
          "Should he call, tell him I am busy."
        ],
        answer: 2,
        explanation: "We do not use 'will' in a standard 1st conditional 'if' clause; it should be 'If he comes, I will go.'"
      },
      {
        question: "'If only I _____ harder for the admission test!' (Expressing past regret)",
        options: ["studied", "had studied", "study", "would study"],
        answer: 1,
        explanation: "'If only' expressing regret about the past uses Past Perfect ('had studied')."
      },
      {
        question: "'Supposing he _____ to arrive late, how will we start the program?'",
        options: ["were", "is", "had been", "would be"],
        answer: 1,
        explanation: "Because the main clause is 1st conditional ('will we start'), 'Supposing' (= If) takes Present Indefinite ('is')."
      }
    ]
  },

  mod_en_08: {
    extraLectureSlide: {
      badgeText: "Subjunctive & Causative",
      title: "Subjunctive Mood & Causative Verbs: Complete DU Toolkit",
      subtitle: "Mandative Subjunctive (Base V1) & Active/Passive Causatives",
      highlights: [
        "Subjunctive Verbs & Adjectives: advise, ask, command, demand, insist, order, propose, recommend, request, require, suggest, urge | essential, imperative, important, mandatory, necessary, urgent, vital.",
        "Subjunctive Formula: Verb/Adjective + THAT + Subject + BASE VERB (V1) — NO '-s/-es', NO 'was/were' (use 'be'), NO 'don't' (use 'not + V1')! Example: 'It is imperative that he BE on time' / 'The doctor suggested that she NOT eat sugar.'",
        "Active Causatives: MAKE + person + V1 | LET + person + V1 | HAVE + person + V1 | GET + person + TO + V1 | HELP + person + (to) + V1.",
        "Passive Causatives: HAVE / GET + thing + V3 ('I had my hair cut', 'She got her car repaired')."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Classic DU Subjunctive Trap:</strong> Students often pick 'is' or 'was' or 'should be' instead of the bare subjunctive! Remember: In American/formal DU admission tests, <em>'The committee recommended that the plan <strong>be</strong> approved'</em> is preferred over 'is approved'. And watch out for <em>'Get'</em>: 'I got him <strong>to fix</strong> the car' (person -> to+V1) vs 'I got the car <strong>fixed</strong>' (thing -> V3)!</p></div>`,
      tips: "Golden Rule: Subjunctive negative is ALWAYS 'not + V1' (e.g., 'insisted that he NOT leave'), NEVER 'does not leave' or 'did not leave'!"
    },
    mcqs: [
      {
        question: "'The doctor strongly recommended that the patient _____ smoking immediately.'",
        options: ["stops", "stopped", "stop", "will stop"],
        answer: 2,
        explanation: "'Recommend + that + subject' triggers the mandative subjunctive, requiring the bare infinitive ('stop') regardless of tense or singular subject."
      },
      {
        question: "'It is imperative that every citizen _____ the traffic rules.'",
        options: ["obeys", "obey", "obeyed", "is obeying"],
        answer: 1,
        explanation: "'It is imperative that' requires the subjunctive base verb ('obey'), without '-s'."
      },
      {
        question: "'The manager insisted that the report _____ submitted before 5 PM.'",
        options: ["is", "was", "be", "will be"],
        answer: 2,
        explanation: "Passive mandative subjunctive uses 'be + V3' ('be submitted')."
      },
      {
        question: "'She suggested that he _____ the offer without thinking twice.'",
        options: [
          "does not reject",
          "not reject",
          "did not reject",
          "not to reject"
        ],
        answer: 1,
        explanation: "Negative subjunctive is formed simply with 'not + base verb' ('not reject'), without 'do/does/did'."
      },
      {
        question: "'I got my younger brother _____ my room while I was away.'",
        options: ["clean", "to clean", "cleaned", "cleaning"],
        answer: 1,
        explanation: "Active causative with 'get' + person requires a full infinitive ('to clean')."
      },
      {
        question: "'I had my bicycle _____ at the local workshop yesterday.'",
        options: ["repair", "to repair", "repaired", "repairing"],
        answer: 2,
        explanation: "Passive causative ('had + thing') requires the past participle V3 ('repaired')."
      },
      {
        question: "'The teacher had the students _____ a summary of the poem.'",
        options: ["to write", "write", "wrote", "written"],
        answer: 1,
        explanation: "Active causative with 'have' + person requires the bare infinitive V1 ('write')."
      },
      {
        question: "'The strict rules made the players _____ harder than ever.'",
        options: ["to practice", "practiced", "practice", "practicing"],
        answer: 2,
        explanation: "Active causative 'make + person' takes V1 without 'to' ('practice')."
      },
      {
        question: "Which of the following verbs does NOT trigger the mandative subjunctive?",
        options: ["Demand", "Propose", "Believe", "Urge"],
        answer: 2,
        explanation: "'Believe' is a verb of opinion/fact (taking indicative), whereas 'demand', 'propose', and 'urge' express necessity/desire (subjunctive)."
      },
      {
        question: "'It is essential that you _____ present at the orientation.'",
        options: ["are", "be", "were", "will be"],
        answer: 1,
        explanation: "'It is essential that' takes the subjunctive base form 'be'."
      },
      {
        question: "'She let her son _____ out until midnight.'",
        options: ["to stay", "stay", "stayed", "staying"],
        answer: 1,
        explanation: "'Let + person' takes a bare infinitive V1 ('stay')."
      },
      {
        question: "'We must get the roof _____ before the monsoon starts.'",
        options: ["fix", "to fix", "fixed", "fixing"],
        answer: 2,
        explanation: "'Get + thing (the roof)' takes V3 ('fixed') in the passive causative."
      },
      {
        question: "Choose the correct sentence using the mandative subjunctive after 'demanded':",
        options: [
          "He demanded that the money is returned.",
          "He demanded that the money be returned.",
          "He demanded that the money was returned.",
          "He demanded the money to be return."
        ],
        answer: 1,
        explanation: "'Demand + that' requires passive subjunctive 'be returned'."
      },
      {
        question: "'The coach urged that the team _____ its best effort.'",
        options: ["gives", "gave", "give", "giving"],
        answer: 2,
        explanation: "Even with a collective singular noun ('the team'), the subjunctive requires 'give'."
      },
      {
        question: "'I need to have the mechanic _____ my brakes.'",
        options: ["checked", "to check", "check", "checking"],
        answer: 2,
        explanation: "'Have + person (the mechanic)' takes V1 ('check')."
      }
    ]
  },

  mod_en_09: {
    extraLectureSlide: {
      badgeText: "Inversion & Modifiers",
      title: "Negative Inversion & Modifiers (Dangling & Misplaced)",
      subtitle: "How to Fix Dangling Participles and Master Auxiliary Inversion",
      highlights: [
        "Negative Inversion Triggers: Never, Seldom, Rarely, Hardly, Scarcely, Barely, Little, Only after/when/by, Not only, Not until, Under no circumstances, On no account, Nowhere.",
        "Inversion Formula: Negative Adverbial + AUXILIARY VERB (do/did/does/have/had/can/is) + SUBJECT + MAIN VERB! ('Never have I seen...', 'Not only did he come...', 'Seldom does she complain').",
        "Only / Not Until Trap: Inversion happens in the MAIN clause, NOT the subordinate clause! ('Only after he finished his work DID he go home' — NOT 'Only after did he finish...').",
        "Dangling Modifier Rule: The subject of the introductory participial/prepositional phrase MUST be the immediate subject after the comma! Wrong: 'Walking down the street, a tree fell on him.' Right: 'Walking down the street, HE saw a tree fall.'"
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Misplaced Modifier Trap:</strong> Modifiers like <em>only, almost, nearly, just</em> should be placed immediately before the word they modify. Compare: 'He <em>only</em> eats vegetables' (does nothing else) vs 'He eats <em>only</em> vegetables' (eats nothing else). Also check 'So + adj + that' inversion: 'So fast <strong>did he run</strong> that nobody could catch him.'</p></div>`,
      tips: "DU Golden Check: Whenever a sentence starts with 'Walking/Having/To + V1/After + V-ing..., [?]': ask WHO is doing that action—that person MUST be the very first word after the comma!"
    },
    mcqs: [
      {
        question: "'Never _____ such a breathtaking sunset in my entire life.'",
        options: [
          "I have seen",
          "have I seen",
          "I saw",
          "did I saw"
        ],
        answer: 1,
        explanation: "Starting a sentence with a negative adverb ('Never') requires subject-auxiliary inversion: 'have I seen'."
      },
      {
        question: "'Not only _____ the exam, but she also won a gold medal.'",
        options: [
          "she passed",
          "did she pass",
          "passed she",
          "was she passed"
        ],
        answer: 1,
        explanation: "'Not only' at the beginning triggers inversion using the auxiliary 'did' + subject + V1 ('did she pass')."
      },
      {
        question: "'Only after the rain stopped _____ the stadium.'",
        options: [
          "the players entered",
          "did the players enter",
          "entered the players",
          "had the players enter"
        ],
        answer: 1,
        explanation: "With 'Only after + clause', inversion occurs in the MAIN clause ('did the players enter'), not in the 'after' clause."
      },
      {
        question: "Identify the sentence that is FREE from a dangling modifier:",
        options: [
          "Walking through the forest, a deer crossed our path.",
          "To get a good score, the syllabus must be completed.",
          "Having finished the assignment, Sarah went out for a walk.",
          "After reading the book, the movie was disappointing."
        ],
        answer: 2,
        explanation: "In option 3, 'Sarah' is the person who finished the assignment, so placing 'Sarah' right after the comma makes it grammatically sound."
      },
      {
        question: "'Seldom _____ such dedication among young volunteers.'",
        options: [
          "we see",
          "do we see",
          "are we see",
          "see we"
        ],
        answer: 1,
        explanation: "'Seldom' at the start requires 'do + subject + V1' ('do we see')."
      },
      {
        question: "'Under no circumstances _____ this confidential document.'",
        options: [
          "you should sign",
          "should you sign",
          "you must sign",
          "do you should sign"
        ],
        answer: 1,
        explanation: "'Under no circumstances' triggers inversion with the modal auxiliary: 'should you sign'."
      },
      {
        question: "Fix the dangling modifier: 'Being very tired, _____.'",
        options: [
          "the soft bed looked inviting to me",
          "my tired eyes started closing slowly",
          "I decided to go to bed early",
          "a deep sleep came very quickly"
        ],
        answer: 2,
        explanation: "The person who was 'being very tired' is 'I', so 'I' must be the subject of the main clause."
      },
      {
        question: "'Little _____ that a surprise party was waiting for him.'",
        options: [
          "he knew",
          "did he know",
          "knew he",
          "was he know"
        ],
        answer: 1,
        explanation: "'Little' (= not at all) at the beginning requires inversion: 'did he know'."
      },
      {
        question: "'So severely _____ in the crash that he was rushed to the ICU.'",
        options: [
          "he was injured",
          "was he injured",
          "injured he was",
          "did he injured"
        ],
        answer: 1,
        explanation: "'So + adverb/adjective' at the start of a sentence triggers inversion: 'was he injured'."
      },
      {
        question: "Which sentence places the modifier 'only' most accurately to mean 'he has no other siblings'?",
        options: [
          "He only has one sister.",
          "Only he has one sister.",
          "He has only one sister.",
          "He has one sister only."
        ],
        answer: 2,
        explanation: "Placing 'only' directly before 'one sister' clearly modifies the quantity 'one'."
      },
      {
        question: "'Not until midnight _____ home.'",
        options: [
          "did he return",
          "he returned",
          "returned he",
          "was he return"
        ],
        answer: 0,
        explanation: "'Not until + time' at the beginning requires inversion in the main clause: 'did he return'."
      },
      {
        question: "Identify the sentence with a Misplaced Modifier:",
        options: [
          "She wore a bright red dress to the party.",
          "The hungry boy almost ate the entire large pizza.",
          "He carefully read all the printed exam instructions.",
          "They found a lost leather wallet on the bus."
        ],
        answer: 1,
        explanation: "'Almost ate' means he didn't actually eat it! It should be 'The boy ate almost the entire pizza.'"
      },
      {
        question: "'Nowhere else _____ such hospitality.'",
        options: [
          "you will find",
          "will you find",
          "find you",
          "are you find"
        ],
        answer: 1,
        explanation: "'Nowhere else' is a negative adverbial requiring modal inversion: 'will you find'."
      },
      {
        question: "'_____ by the loud noise, the baby started crying.'",
        options: [
          "Frightening",
          "Frightened",
          "Having frighten",
          "To frighten"
        ],
        answer: 1,
        explanation: "The baby received the fright (passive meaning), so the past participle 'Frightened' is required."
      },
      {
        question: "'On no account _____ the laboratory without safety goggles.'",
        options: [
          "students may enter",
          "may students enter",
          "do students may enter",
          "students enter"
        ],
        answer: 1,
        explanation: "'On no account' triggers modal inversion: 'may students enter'."
      }
    ]
  },

  mod_en_10: {
    extraLectureSlide: {
      badgeText: "Voice & Narration Traps",
      title: "Voice Change & Indirect Narration: Exceptional DU Rules",
      subtitle: "Prepositions Other Than 'By', Quasi-Passive, Imperatives & Optatives",
      highlights: [
        "Non-'By' Passive Prepositions: Know -> known TO; Surprise/Astonish/Shock/Vex/Marvel -> AT; Please/Satisfy/Displease/Fill/Cover -> WITH; Interest/Contain -> IN ('The jar contains milk' -> 'Milk is contained IN the jar').",
        "Quasi-Passive Verbs: 'Honey tastes sweet' -> 'Honey is sweet when it is tasted' (OR 'Honey is tasted sweet'). 'The house is building' -> 'The house is being built'.",
        "Who vs Whom in Passive: 'Who taught you English?' -> 'By whom were you taught English?' | 'Whom did you call?' -> 'Who was called by you?'",
        "Complex Narration Traps: 'Good morning' -> wished good morning; 'Thank you' -> thanked; 'Let us' (proposal) -> proposed/suggested that THEY should + V1; 'Let me/him' (permission) -> requested/wished that he might + V1."
      ],
      bodyHtml: `<div class="deck-card-body"><p><strong>Imperative & 'Must' Narration:</strong><br>• Imperative Passive: 'Do the work' -> 'Let the work be done.' / 'Don't touch it' -> 'Let it not be touched.'<br>• 'Must' in Indirect Speech: If 'must' expresses obligation at the moment -> changes to <em>had to</em> ('He said, "I must go"' -> 'He said that he had to go'). If 'must' expresses a permanent rule/universal truth -> remains <em>must</em>!</p></div>`,
      tips: "DU Favorite: 'Panic seized the writer' -> 'The writer was seized WITH panic' (NOT 'by panic'!)."
    },
    mcqs: [
      {
        question: "What is the correct passive form of 'The news shocked us all'?",
        options: [
          "We all were shocked by the news.",
          "We all were shocked with the news.",
          "We all were shocked at the news.",
          "We all are shocked at the news."
        ],
        answer: 2,
        explanation: "Verbs like 'shock', 'surprise', 'astonish', and 'marvel' take the preposition 'at' (not 'by') in the passive voice."
      },
      {
        question: "Choose the correct passive form of 'Who broke the glass?'",
        options: [
          "By whom was the glass broken?",
          "By whom the glass was broken?",
          "Who was broken the glass?",
          "Whom was the glass broken by?"
        ],
        answer: 0,
        explanation: "Interrogative passive with 'Who' begins with 'By whom + auxiliary verb + subject + V3'."
      },
      {
        question: "Change into passive: 'The bottle contains pure honey.'",
        options: [
          "Pure honey is contained by the bottle.",
          "Pure honey is contained in the bottle.",
          "Pure honey is contained with the bottle.",
          "Pure honey was contained in the bottle."
        ],
        answer: 1,
        explanation: "'Contain' takes the preposition 'in' in the passive voice ('is contained in')."
      },
      {
        question: "What is the passive form of 'Do not look down upon the poor'?",
        options: [
          "Let not the poor be looked down upon.",
          "Let the poor not be looked down.",
          "The poor should not looked down upon.",
          "Let not the poor looked down upon."
        ],
        answer: 0,
        explanation: "Negative imperative passive: 'Let not + object (or Let + object + not) + be + V3', keeping the phrasal preposition 'down upon' intact."
      },
      {
        question: "Change into indirect speech: He said to me, 'Let us go for a walk.'",
        options: [
          "He told me that we should go for a long walk.",
          "He proposed to me that we should go for a walk.",
          "He requested me politely to go for a morning walk.",
          "He ordered me that we might go for an evening walk."
        ],
        answer: 1,
        explanation: "'Let us' expressing a suggestion/proposal uses 'proposed/suggested to + object + that + we/they should + V1'."
      },
      {
        question: "What is the passive form of 'Panic seized the passengers'?",
        options: [
          "The passengers were seized by panic.",
          "The passengers were seized with panic.",
          "The passengers were seized in panic.",
          "The passengers are seized with panic."
        ],
        answer: 1,
        explanation: "'Seize' takes the preposition 'with' in the passive voice ('were seized with panic')."
      },
      {
        question: "Change into indirect speech: She said, 'May Allah bless you.'",
        options: [
          "She said that Allah might bless me.",
          "She prayed that Allah might bless me.",
          "She wished that Allah may bless you.",
          "She told that Allah would bless me."
        ],
        answer: 1,
        explanation: "Optative sentences expressing prayer use 'prayed that + subject + might + V1'."
      },
      {
        question: "What is the correct passive of 'I know him very well'?",
        options: [
          "He is known by me very well.",
          "He is known to me very well.",
          "He is known with me very well.",
          "He was known to me very well."
        ],
        answer: 1,
        explanation: "'Known' is always followed by 'to' in the passive voice ('known to me')."
      },
      {
        question: "Change into indirect speech: 'The teacher said to the students, \"Don't make a noise.\"'",
        options: [
          "The teacher forbade the students not to make a noise.",
          "The teacher forbade the students to make a noise.",
          "The teacher ordered the students don't make a noise.",
          "The teacher told the students that don't make a noise."
        ],
        answer: 1,
        explanation: "'Forbade' already carries a negative meaning, so it is followed by 'to + V1' (NEVER 'not to + V1')."
      },
      {
        question: "Identify the correct passive form of 'Honey tastes sweet':",
        options: [
          "Honey is sweet when it is tasted.",
          "Honey is tasted very sweet by us.",
          "Sweet is tasted by pure natural honey.",
          "Honey was sweet when it was tasted."
        ],
        answer: 0,
        explanation: "Quasi-passive verbs with a complement ('tastes sweet') change to 'Subject + is + adjective + when it is + V3'."
      },
      {
        question: "Change into indirect speech: He said, 'What a pity!'",
        options: [
          "He exclaimed with sorrow that it was a great pity.",
          "He said to us that what a pity it was indeed.",
          "He exclaimed in surprise that it is a great pity.",
          "He asked everyone what a terrible pity it was."
        ],
        answer: 0,
        explanation: "Exclamatory 'What a pity!' becomes 'exclaimed with sorrow that it was a great pity'."
      },
      {
        question: "What is the active voice of 'My pocket has been picked'?",
        options: [
          "Someone picked my pocket.",
          "Someone has picked my pocket.",
          "A thief had picked my pocket.",
          "They have picked my pocket."
        ],
        answer: 1,
        explanation: "When the agent is omitted in passive ('has been picked'), supply 'Someone' and keep the same Present Perfect tense ('has picked')."
      },
      {
        question: "Change into indirect speech: She said to him, 'Are you coming tomorrow?'",
        options: [
          "She asked him if he was coming tomorrow.",
          "She asked him whether he was coming the next day.",
          "She asked him that if he was coming the next day.",
          "She told him whether he is coming the next day."
        ],
        answer: 1,
        explanation: "Yes/No questions use 'if/whether', shift tense back ('are coming' -> 'was coming'), and change 'tomorrow' to 'the next day'."
      },
      {
        question: "What is the passive form of 'Never tell a lie'?",
        options: [
          "Let never a lie be told.",
          "Let a lie never be told.",
          "A lie should never told.",
          "Let not a lie never be told."
        ],
        answer: 1,
        explanation: "Imperative with 'Never' becomes 'Let + object + never + be + V3'."
      },
      {
        question: "Change into indirect speech: He said, 'I must leave now.'",
        options: [
          "He said that he must leave now.",
          "He said that he had to leave then.",
          "He said that he has to leave then.",
          "He said that he would leave now."
        ],
        answer: 1,
        explanation: "'Must' expressing present/immediate necessity changes to 'had to', and 'now' changes to 'then'."
      }
    ]
  }
};
