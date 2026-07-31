// Comprehensive Grammar Data & Lesson Content
const lessonsData = [
  {
    day: 1,
    title: "Day 1: Present Simple Tense & Basic Rules",
    accordionModules: [
      {
        title: "1. Present Simple Tense Rules & Uses",
        content: `
          <p>Present Simple Tense daily routines, universal facts, aur repeated actions ke liye use hota hai.</p>
          <ul>
            <li><strong>Formulas:</strong>
              <ul>
                <li><strong>Positive:</strong> Subject + Verb (1st form) (+ s/es for He/She/It) + Object.</li>
                <li><strong>Negative:</strong> Subject + do/does not + Verb (1st form) + Object.</li>
                <li><strong>Question:</strong> Do/Does + Subject + Verb (1st form) + Object?</li>
              </ul>
            </li>
            <li><strong>Examples:</strong> <em>"He drinks water."</em>, <em>"They play football."</em></li>
          </ul>
        `
      },
      {
        title: "2. Rules for Adding -s / -es to Verbs & Nouns",
        content: `
          <p>Jab Subject <strong>He, She, It</strong> ya Singular Noun ho, tab Verb ke sath -s ya -es lagaya jata hai:</p>
          <ul>
            <li>Words ending in <strong>-ch, -sh, -s, -x, -z, -o</strong> &rarr; Add <strong>-es</strong>
              <br><em>Examples: Watch &rarr; Watches, Go &rarr; Goes, Box &rarr; Boxes, Pass &rarr; Passes.</em>
            </li>
            <li>Words ending in <strong>Consonant + y</strong> &rarr; Change <strong>y to -ies</strong>
              <br><em>Examples: Study &rarr; Studies, Fly &rarr; Flies.</em>
            </li>
            <li>Words ending in <strong>Vowel + y</strong> &rarr; Just add <strong>-s</strong>
              <br><em>Examples: Play &rarr; Plays, Enjoy &rarr; Enjoys.</em>
            </li>
          </ul>
        `
      },
      {
        title: "3. Singular & Plural Noun Rules",
        content: `
          <p>Nouns ko singular se plural banane ke basic rules:</p>
          <ul>
            <li><strong>Regular (+s):</strong> Cat &rarr; Cats, Book &rarr; Books.</li>
            <li><strong>Ends with -f / -fe (+ves):</strong> Leaf &rarr; Leaves, Knife &rarr; Knives, Wife &rarr; Wives.</li>
            <li><strong>Ends with Consonant + y (+ies):</strong> Baby &rarr; Babies, City &rarr; Cities, Country &rarr; Countries.</li>
            <li><strong>Irregular Plurals:</strong> Man &rarr; Men, Child &rarr; Children, Foot &rarr; Feet, Tooth &rarr; Teeth, Mouse &rarr; Mice.</li>
          </ul>
        `
      }
    ],
    step2Words: ["She", "reads", "a", "book", "every", "night"],
    step2Correct: "She reads a book every night",
    step3Target: "He reads books daily.",
    
    // STEP 4 SPELLING QUIZ
    step4Spelling: [
      {
        options: ["Recieve", "Receeve", "Receive", "Recive"],
        correctIndex: 2
      },
      {
        options: ["Definite", "Definitee", "Definitey", "Defenite"],
        correctIndex: 0
      },
      {
        options: ["Seperate", "Separate", "Seperat", "Seprate"],
        correctIndex: 1
      },
      {
        options: ["Necessary", "Necesary", "Neccessary", "Nessasary"],
        correctIndex: 0
      },
      {
        options: ["Accommodate", "Acommodate", "Accomodate", "Acomodate"],
        correctIndex: 0
      }
    ],

    // STEP 5 QUIZ
    step5Quiz: [
      {
        q: "In 'The sun rises in the east', what type of truth does the present simple show?",
        options: [
          "A temporary action happening right now.",
          "A universal / scientific general fact.",
          "A future planned arrangement.",
          "A past completed action."
        ],
        correctIndex: 1
      },
      {
        q: "Identify the INCORRECT usage in daily routines:",
        options: [
          "I wake up at 7 AM.",
          "He washes his car on Sundays.",
          "She go to school every day.",
          "We eat lunch together."
        ],
        correctIndex: 2
      },
      {
        q: "What auxiliary verb is used for forming questions in Present Simple for 'You'?",
        options: ["Does", "Do", "Is", "Are"],
        correctIndex: 1
      },
      {
        q: "What is the plural form of the word 'Baby'?",
        options: ["Babys", "Babies", "Babes", "Babyes"],
        correctIndex: 1
      }
    ],

    // 5-MARK CONCEPTUAL TEST
    conceptualTest: [
      {
        q: "Q1: Which sentence correctly applies the -es rule for a third-person singular subject?",
        options: [
          "He watchs television after dinner.",
          "He watches television after dinner.",
          "He watchies television after dinner.",
          "He watching television after dinner."
        ],
        correctIndex: 1
      },
      {
        q: "Q2: Convert 'The leaf falls from the tree' into correct plural form:",
        options: [
          "The leafs falls from the trees.",
          "The leaves fall from the trees.",
          "The leafies fall from the trees.",
          "The leaves falls from the trees."
        ],
        correctIndex: 1
      },
      {
        q: "Q3: Select the option that uses correct article (A/An) and Present Simple verb:",
        options: [
          "She eats an apple every morning.",
          "She eats a apple every morning.",
          "She eat an apple every morning.",
          "She eating an apple every morning."
        ],
        correctIndex: 0
      },
      {
        q: "Q4: Choose the correct sentence with 'Do/Does' question format:",
        options: [
          "Does she likes ice cream?",
          "Do she like ice cream?",
          "Does she like ice cream?",
          "Is she likes ice cream?"
        ],
        correctIndex: 2
      },
      {
        q: "Q5: What is the plural of 'Knife' and 'City'?",
        options: [
          "Knifes / Citys",
          "Knives / Cities",
          "Knifies / Cityes",
          "Knives / Citys"
        ],
        correctIndex: 1
      }
    ]
  },
  {
    day: 2,
    title: "Day 2: Present Continuous Tense & Action Verbs",
    accordionModules: [
      {
        title: "1. Present Continuous Tense Rules",
        content: `
          <p>Present Continuous un kaam ke liye use hota hai jo is waqt (right now) ho rahe hon.</p>
          <ul>
            <li><strong>Formula:</strong> Subject + is / am / are + Verb(ing) + Object.</li>
            <li><strong>He / She / It:</strong> Use <strong>is</strong></li>
            <li><strong>I:</strong> Use <strong>am</strong></li>
            <li><strong>You / We / They:</strong> Use <strong>are</strong></li>
          </ul>
        `
      }
    ],
    step2Words: ["They", "are", "playing", "football", "in", "the", "park"],
    step2Correct: "They are playing football in the park",
    step3Target: "She is studying for her English exam right now.",
    step4Spelling: [
      { options: ["Continuous", "Continuos", "Contineous", "Continouse"], correctIndex: 0 },
      { options: ["Grammar", "Grammer", "Grammerr", "Grmmar"], correctIndex: 0 },
      { options: ["Beginning", "Begining", "Begning", "Begininng"], correctIndex: 0 },
      { options: ["Writing", "Writting", "Writeng", "Writinng"], correctIndex: 0 },
      { options: ["Running", "Runing", "Runenng", "Runnning"], correctIndex: 0 }
    ],
    step5Quiz: [
      { q: "Which sentence is in Present Continuous Tense?", options: ["He plays tennis.", "He played tennis.", "He is playing tennis.", "He has played tennis."], correctIndex: 2 },
      { q: "Fill in the blank: 'I _____ reading a book.'", options: ["is", "am", "are", "be"], correctIndex: 1 },
      { q: "Fill in the blank: 'They _____ playing cricket.'", options: ["is", "am", "are", "was"], correctIndex: 2 },
      { q: "What is the -ing form of 'Write'?", options: ["Writting", "Writing", "Writeing", "Writeng"], correctIndex: 1 }
    ],
    conceptualTest: [
      { q: "Q1: Select the correct present continuous sentence:", options: ["She is write a letter.", "She is writing a letter.", "She writing a letter.", "She am writing a letter."], correctIndex: 1 },
      { q: "Q2: Which auxiliary verb goes with 'We'?", options: ["is", "am", "are", "does"], correctIndex: 2 },
      { q: "Q3: What action does Present Continuous describe?", options: ["Past habit", "Action happening right now", "Universal truth", "Future wish"], correctIndex: 1 },
      { q: "Q4: Negative form of 'He is sleeping':", options: ["He not sleeping.", "He is not sleeping.", "He does not sleeping.", "He no sleeping."], correctIndex: 1 },
      { q: "Q5: Correct question form:", options: ["Are you coming?", "Is you coming?", "Do you coming?", "Am you coming?"], correctIndex: 0 }
    ]
  }
];

// DASHBOARD GRAMMAR RULES HUB (EXPANDABLE SECTIONS)
const globalGrammarHubData = [
  {
    title: "🔤 Vowels, Consonants & Articles (A, An, The)",
    content: `
      <ul>
        <li><strong>Vowels:</strong> A, E, I, O, U. Un sab words se pehle <strong>'An'</strong> use hota hai jin ki starting sound Vowel ho (e.g., <em>An apple, An umbrella, An hour</em>).</li>
        <li><strong>Consonants:</strong> Baqi tamam letters (B, C, D, F, G...). In se pehle <strong>'A'</strong> lagta hai (e.g., <em>A car, A book, A university</em>).</li>
        <li><strong>The (Definite Article):</strong> Specific items, rivers, world landmarks, aur unique items ke sath lagta hai (e.g., <em>The sun, The Eiffel Tower, The manager</em>).</li>
      </ul>
    `
  },
  {
    title: "✏️ Verb & Noun Rules: -s vs -es Usage",
    content: `
      <ul>
        <li><strong>Add -es when words end in:</strong> <em>-s, -sh, -ch, -x, -z, -o</em>.
          <br>Examples: <strong>Pass &rarr; Passes, Bush &rarr; Bushes, Match &rarr; Matches, Fox &rarr; Foxes, Potato &rarr; Potatoes.</strong>
        </li>
        <li><strong>Consonant + Y:</strong> Y ko hata kar <strong>-ies</strong> lagayein (e.g., <em>Fly &rarr; Flies, Carry &rarr; Carries</em>).</li>
        <li><strong>Vowel + Y:</strong> Sirf <strong>-s</strong> lagayein (e.g., <em>Boy &rarr; Boys, Play &rarr; Plays</em>).</li>
      </ul>
    `
  },
  {
    title: "📚 Singular & Plural Master Rules",
    content: `
      <ul>
        <li><strong>Rule 1 (+s):</strong> Normal Nouns &rarr; <em>Dog &rarr; Dogs, Table &rarr; Tables</em>.</li>
        <li><strong>Rule 2 (-f / -fe &rarr; -ves):</strong> <em>Wife &rarr; Wives, Knife &rarr; Knives, Leaf &rarr; Leaves, Half &rarr; Halves, Calf &rarr; Calves.</em></li>
        <li><strong>Rule 3 (-y &rarr; -ies):</strong> <em>Baby &rarr; Babies, City &rarr; Cities, Lady &rarr; Ladies, Party &rarr; Parties.</em></li>
        <li><strong>Rule 4 (Irregular Transformation):</strong>
          <br><em>Man &rarr; Men, Woman &rarr; Women, Child &rarr; Children, Person &rarr; People, Foot &rarr; Feet, Tooth &rarr; Teeth, Goose &rarr; Geese.</em>
        </li>
      </ul>
    `
  },
  {
    title: "⏳ All 12 Tenses Summary Matrix",
    content: `
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:14px;">
          <tr style="background:#263750; color:#40a9ff;">
            <th style="padding:8px; border:1px solid #334d6e;">Tense</th>
            <th style="padding:8px; border:1px solid #334d6e;">Formula</th>
            <th style="padding:8px; border:1px solid #334d6e;">Example</th>
          </tr>
          <tr><td style="padding:6px; border:1px solid #334d6e;"><strong>Present Simple</strong></td><td style="padding:6px; border:1px solid #334d6e;">S + V1 (s/es) + O</td><td style="padding:6px; border:1px solid #334d6e;">I eat food. / He eats.</td></tr>
          <tr><td style="padding:6px; border:1px solid #334d6e;"><strong>Present Continuous</strong></td><td style="padding:6px; border:1px solid #334d6e;">S + is/am/are + V-ing + O</td><td style="padding:6px; border:1px solid #334d6e;">She is reading.</td></tr>
          <tr><td style="padding:6px; border:1px solid #334d6e;"><strong>Present Perfect</strong></td><td style="padding:6px; border:1px solid #334d6e;">S + has/have + V3 + O</td><td style="padding:6px; border:1px solid #334d6e;">They have arrived.</td></tr>
          <tr><td style="padding:6px; border:1px solid #334d6e;"><strong>Past Simple</strong></td><td style="padding:6px; border:1px solid #334d6e;">S + V2 + O</td><td style="padding:6px; border:1px solid #334d6e;">We watched a movie.</td></tr>
          <tr><td style="padding:6px; border:1px solid #334d6e;"><strong>Future Simple</strong></td><td style="padding:6px; border:1px solid #334d6e;">S + will + V1 + O</td><td style="padding:6px; border:1px solid #334d6e;">I will succeed.</td></tr>
        </table>
      </div>
    `
  },
  {
    title: "🧩 Nouns, Pronouns, Adjectives & Adverbs",
    content: `
      <ul>
        <li><strong>Noun:</strong> Kisi shakhs, jagah, ya cheez ka naam (e.g., <em>Ali, Lahore, Computer</em>).</li>
        <li><strong>Pronoun:</strong> Noun ki jagah aane wala word (e.g., <em>He, She, It, They, We</em>).</li>
        <li><strong>Adjective:</strong> Noun ki quality/state batane wala word (e.g., <em>Smart student, Red car, Tall building</em>).
          <br><em>Degrees: Good &rarr; Better &rarr; Best | Beautiful &rarr; More Beautiful &rarr; Most Beautiful.</em>
        </li>
        <li><strong>Adverb:</strong> Verb, Adjective ya doosre Adverb ki detail batane wala word (e.g., <em>He runs <strong>quickly</strong>, She speaks <strong>softly</strong></em>).</li>
      </ul>
    `
  }
];
