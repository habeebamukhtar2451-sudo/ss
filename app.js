document.addEventListener('DOMContentLoaded', () => {
  // APP STATE
  let state = {
    currentDayIndex: 0,
    unlockedDays: 1, // Track how many days are unlocked
    currentStep: 1,
    xp: 50,
    streak: 1,
    spellingIndex: 0,
    spellingCorrectCount: 0,
    quizIndex: 0,
    quizCorrectCount: 0,
    userSentence: [],
    userName: "Learner"
  };

  initApp();

  function initApp() {
    setupNavigation();
    renderRoadmap();
    renderLesson(0);
    renderDashboardGrammar();
    setupDictionarySearch();
  }

  // NAVIGATION TABS
  function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
        
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
      });
    });

    // Step Tabs inside Lesson
    document.querySelectorAll('.step-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const stepNum = parseInt(btn.getAttribute('data-step'));
        switchStep(stepNum);
      });
    });
  }

  function switchStep(stepNum) {
    state.currentStep = stepNum;
    document.querySelectorAll('.step-tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.step-content').forEach(c => c.classList.remove('active'));

    document.querySelector(`.step-tab-btn[data-step="${stepNum}"]`).classList.add('active');
    document.getElementById(`step-${stepNum}`).classList.add('active');

    // Update Progress Bar
    const progressPercent = (stepNum / 5) * 100;
    document.getElementById('lesson-progress-bar').style.width = `${progressPercent}%`;
    document.getElementById('progress-text').textContent = `Step ${stepNum} of 5`;
  }

  // ROADMAP SIDEBAR (WITH UNLOCK LOGIC)
  function renderRoadmap() {
    const listContainer = document.getElementById('days-list');
    listContainer.innerHTML = '';

    lessonsData.forEach((lesson, index) => {
      const btn = document.createElement('button');
      const isUnlocked = index < state.unlockedDays;

      btn.className = `day-btn ${index === state.currentDayIndex ? 'active' : ''}`;
      btn.style.opacity = isUnlocked ? '1' : '0.5';
      btn.style.cursor = isUnlocked ? 'pointer' : 'not-allowed';

      btn.innerHTML = isUnlocked 
        ? `<i class="fa-solid fa-calendar-day"></i> Day ${lesson.day}`
        : `<i class="fa-solid fa-lock"></i> Day ${lesson.day} (Locked)`;

      btn.onclick = () => {
        if (!isUnlocked) {
          alert("Pehle पिछला Day (Day " + (index) + ") complete karein!");
          return;
        }
        state.currentDayIndex = index;
        document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderLesson(index);
      };
      listContainer.appendChild(btn);
    });
  }

  // RENDER LESSON
  function renderLesson(index) {
    const lesson = lessonsData[index];
    document.getElementById('lesson-title').textContent = lesson.title;

    // Reset Steps to Step 1
    switchStep(1);

    // Step 1: Accordion
    const accordionContainer = document.getElementById('interactive-lecture-accordion');
    accordionContainer.innerHTML = '';
    lesson.accordionModules.forEach((mod, modIdx) => {
      const item = document.createElement('div');
      item.className = 'accordion-item';
      item.innerHTML = `
        <div class="accordion-header">
          <span>${mod.title}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </div>
        <div class="accordion-body ${modIdx === 0 ? '' : 'hidden'}">
          ${mod.content}
        </div>
      `;
      item.querySelector('.accordion-header').onclick = () => {
        item.querySelector('.accordion-body').classList.toggle('hidden');
      };
      accordionContainer.appendChild(item);
    });

    document.getElementById('btn-next-to-step2').onclick = () => switchStep(2);

    setupStep2(lesson);
    setupStep3(lesson);
    setupStep4(lesson);
    setupStep5(lesson);
  }

  // STEP 2: ARRANGE WORDS LOGIC
  function setupStep2(lesson) {
    const dropZone = document.getElementById('sentence-drop-zone');
    const chipsContainer = document.getElementById('word-chips-container');
    const feedback = document.getElementById('step2-feedback');
    const nextBtn = document.getElementById('btn-next-to-step3');
    
    state.userSentence = [];
    dropZone.innerHTML = '';
    chipsContainer.innerHTML = '';
    feedback.textContent = '';
    nextBtn.classList.add('hidden');

    const shuffled = [...lesson.step2Words].sort(() => Math.random() - 0.5);

    shuffled.forEach(word => {
      const chip = document.createElement('div');
      chip.className = 'word-chip';
      chip.textContent = word;
      chip.onclick = () => {
        state.userSentence.push(word);
        chip.style.visibility = 'hidden';
        renderDropZone();
      };
      chipsContainer.appendChild(chip);
    });

    function renderDropZone() {
      dropZone.innerHTML = '';
      state.userSentence.forEach((w, i) => {
        const placed = document.createElement('div');
        placed.className = 'word-chip';
        placed.textContent = w;
        placed.onclick = () => {
          state.userSentence.splice(i, 1);
          renderDropZone();
          Array.from(chipsContainer.children).forEach(c => {
            if (c.textContent === w && c.style.visibility === 'hidden') {
              c.style.visibility = 'visible';
            }
          });
        };
        dropZone.appendChild(placed);
      });
    }

    document.getElementById('btn-reset-words').onclick = () => setupStep2(lesson);

    document.getElementById('btn-check-sentence').onclick = () => {
      const constructed = state.userSentence.join(' ');
      if (constructed === lesson.step2Correct) {
        feedback.style.color = '#10b981';
        feedback.textContent = 'Awesome! Correct Sentence Structure!';
        nextBtn.classList.remove('hidden');
        addXP(20);
      } else {
        feedback.style.color = '#ef4444';
        feedback.textContent = 'Incorrect arrangement. Try again!';
      }
    };

    nextBtn.onclick = () => switchStep(3);
  }

  // STEP 3: VOICE PRACTICE LOGIC
  function setupStep3(lesson) {
    const targetText = lesson.step3Target;
    document.getElementById('target-speaking-text').textContent = `"${targetText}"`;
    const micBtn = document.getElementById('btn-start-mic');
    const status = document.getElementById('mic-status');
    const transcript = document.getElementById('speech-transcript');
    const feedback = document.getElementById('step3-feedback');
    const nextBtn = document.getElementById('btn-next-to-step4');

    document.getElementById('btn-play-reference-voice').onclick = () => speakText(targetText);

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';

      micBtn.onclick = () => {
        recognition.start();
        micBtn.classList.add('recording');
        status.textContent = "Listening... Speak now!";
      };

      recognition.onresult = (event) => {
        micBtn.classList.remove('recording');
        const spoken = event.results[0][0].transcript;
        transcript.textContent = `"${spoken}"`;

        if (spoken.toLowerCase().replace(/[^\w\s]/gi, '') === targetText.toLowerCase().replace(/[^\w\s]/gi, '')) {
          feedback.style.color = '#10b981';
          feedback.textContent = 'Perfect Pronunciation! Excellent!';
          nextBtn.disabled = false;
          addXP(20);
        } else {
          feedback.style.color = '#f59e0b';
          feedback.textContent = 'Good attempt! Try speaking again for accuracy.';
          nextBtn.disabled = false;
        }
      };

      recognition.onerror = () => {
        micBtn.classList.remove('recording');
        status.textContent = "Mic error or blocked. You can still proceed.";
        nextBtn.disabled = false;
      };
    } else {
      status.textContent = "Speech recognition not supported in browser. You can proceed.";
      nextBtn.disabled = false;
    }

    nextBtn.onclick = () => switchStep(4);
  }

  // STEP 4: SPELLING TEST (STRICT 100% CORRECT RETRY FIX)
  function setupStep4(lesson) {
    state.spellingIndex = 0;
    state.spellingCorrectCount = 0;
    renderSpellingQuestion(lesson);
  }

  function renderSpellingQuestion(lesson) {
    const spellings = lesson.step4Spelling;
    const currentQ = spellings[state.spellingIndex];
    const container = document.getElementById('spelling-question-container');
    const counter = document.getElementById('spelling-question-counter');
    const feedback = document.getElementById('step4-spelling-feedback');
    const nextBtn = document.getElementById('btn-spelling-next');

    counter.textContent = `Word ${state.spellingIndex + 1} of ${spellings.length}`;
    feedback.textContent = '';
    nextBtn.classList.add('hidden');

    container.innerHTML = `
      <h3 class="quiz-question-title">Select the correct spelling:</h3>
      <div class="spelling-options-list"></div>
    `;

    const optionsList = container.querySelector('.spelling-options-list');

    currentQ.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option-btn';
      btn.textContent = optText;

      btn.onclick = () => {
        Array.from(optionsList.children).forEach(b => b.disabled = true);

        if (optIdx === currentQ.correctIndex) {
          btn.classList.add('correct');
          feedback.style.color = '#10b981';
          feedback.textContent = 'Correct Spelling!';
          state.spellingCorrectCount++;
        } else {
          btn.classList.add('wrong');
          optionsList.children[currentQ.correctIndex].classList.add('correct');
          feedback.style.color = '#ef4444';
          feedback.textContent = 'Incorrect!';
        }

        nextBtn.classList.remove('hidden');

        if (state.spellingIndex < spellings.length - 1) {
          nextBtn.textContent = 'Next Word';
          nextBtn.onclick = () => {
            state.spellingIndex++;
            renderSpellingQuestion(lesson);
          };
        } else {
          // LAST QUESTION CHECK
          const total = spellings.length;
          if (state.spellingCorrectCount === total) {
            // ALL 100% CORRECT -> UNLOCK STEP 5
            nextBtn.textContent = 'Continue to Step 5 (Quiz) ';
            nextBtn.onclick = () => switchStep(5);
          } else {
            // NOT 100% -> MUST RETRY
            feedback.style.color = '#f59e0b';
            feedback.textContent = `You got ${state.spellingCorrectCount}/${total} correct. You must get ALL correct to proceed!`;
            nextBtn.textContent = 'Try Spelling Test Again ';
            nextBtn.onclick = () => setupStep4(lesson);
          }
        }
      };

      optionsList.appendChild(btn);
    });
  }

  // STEP 5: INTERACTIVE QUIZ & POP-UP MODAL FIX
  function setupStep5(lesson) {
    state.quizIndex = 0;
    state.quizCorrectCount = 0;
    renderQuizQuestion(lesson);
  }

  function renderQuizQuestion(lesson) {
    const quizList = lesson.step5Quiz;
    const currentQ = quizList[state.quizIndex];
    const container = document.getElementById('quiz-question-container');
    const counter = document.getElementById('quiz-question-counter');
    const feedback = document.getElementById('step5-feedback');
    const nextBtn = document.getElementById('btn-quiz-next');

    counter.textContent = `Question ${state.quizIndex + 1} of ${quizList.length}`;
    feedback.textContent = '';
    nextBtn.classList.add('hidden');

    container.innerHTML = `
      <h3 class="quiz-question-title">${currentQ.q}</h3>
      <div class="quiz-options-list"></div>
    `;

    const optionsList = container.querySelector('.quiz-options-list');

    currentQ.options.forEach((optText, optIdx) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option-btn';
      btn.textContent = optText;

      btn.onclick = () => {
        Array.from(optionsList.children).forEach(b => b.disabled = true);

        if (optIdx === currentQ.correctIndex) {
          btn.classList.add('correct');
          feedback.style.color = '#10b981';
          feedback.textContent = 'Correct!';
          state.quizCorrectCount++;
        } else {
          btn.classList.add('wrong');
          optionsList.children[currentQ.correctIndex].classList.add('correct');
          feedback.style.color = '#ef4444';
          feedback.textContent = 'Wrong Choice!';
        }

        if (state.quizIndex < quizList.length - 1) {
          nextBtn.classList.remove('hidden');
          nextBtn.textContent = 'Next Question';
          nextBtn.onclick = () => {
            state.quizIndex++;
            renderQuizQuestion(lesson);
          };
        } else {
          nextBtn.classList.remove('hidden');
          nextBtn.textContent = 'Finish Quiz & View Results';
          nextBtn.onclick = () => showQuizResultsModal(lesson);
        }
      };

      optionsList.appendChild(btn);
    });
  }

  // POP-UP RESULT MODAL & UNLOCK NEXT DAY LOGIC
  function showQuizResultsModal(lesson) {
    const modal = document.getElementById('quiz-result-modal');
    const popupTitle = document.getElementById('popup-title');
    const correctCountEl = document.getElementById('popup-correct-count');
    const wrongCountEl = document.getElementById('popup-wrong-count');
    const msgText = document.getElementById('popup-message-text');
    const conceptualPrompt = document.getElementById('conceptual-prompt-box');
    const retryBtn = document.getElementById('btn-retry-quiz');

    const total = lesson.step5Quiz.length;
    const correct = state.quizCorrectCount;
    const wrong = total - correct;

    correctCountEl.textContent = correct;
    wrongCountEl.textContent = wrong;
    modal.classList.remove('hidden');

    if (correct === total) {
      popupTitle.textContent = "🎉 Congratulations! You Completed Today's Task!";
      popupTitle.style.color = "#10b981";
      msgText.textContent = "Outstanding performance! You passed all questions accurately.";
      
      conceptualPrompt.classList.remove('hidden');
      retryBtn.classList.add('hidden');

      if (typeof confetti === 'function') {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }

      addXP(50);
      unlockNextDay();
    } else {
      popupTitle.textContent = "Keep Practicing!";
      popupTitle.style.color = "#f59e0b";
      msgText.textContent = "You missed some questions. Give it another try to unlock today's completion badge!";
      
      conceptualPrompt.classList.add('hidden');
      retryBtn.classList.remove('hidden');

      retryBtn.onclick = () => {
        modal.classList.add('hidden');
        setupStep5(lesson);
      };
    }

    document.getElementById('btn-accept-conceptual').onclick = () => {
      modal.classList.add('hidden');
      openConceptualTestModal(lesson);
    };

    document.getElementById('btn-decline-conceptual').onclick = () => {
      modal.classList.add('hidden');
      finishDayAndAskSwitch();
    };
  }

  function unlockNextDay() {
    if (state.unlockedDays <= state.currentDayIndex + 1 && state.unlockedDays < lessonsData.length) {
      state.unlockedDays = state.currentDayIndex + 2;
      renderRoadmap();
    }
  }

  function finishDayAndAskSwitch() {
    const nextDayNum = state.currentDayIndex + 2;
    if (nextDayNum <= lessonsData.length) {
      if (confirm(`Day ${state.currentDayIndex + 1} completed! Would you like to move to Day ${nextDayNum} now?`)) {
        state.currentDayIndex++;
        renderRoadmap();
        renderLesson(state.currentDayIndex);
      }
    } else {
      alert("Great job! You have completed all available days!");
    }
  }

  // 5-MARK CONCEPTUAL TEST MODAL
  function openConceptualTestModal(lesson) {
    const modal = document.getElementById('conceptual-test-modal');
    const qContainer = document.getElementById('conceptual-q-container');
    const closeBtn = document.getElementById('btn-close-conceptual-x');
    const submitBtn = document.getElementById('btn-submit-conceptual');

    modal.classList.remove('hidden');
    qContainer.innerHTML = '';

    const answers = {};

    lesson.conceptualTest.forEach((cQ, qIdx) => {
      const qBlock = document.createElement('div');
      qBlock.className = 'conceptual-q-block margin-bottom-16';
      qBlock.innerHTML = `
        <h4 style="color:#38bdf8; margin-bottom:8px;">${cQ.q}</h4>
        <div class="c-options-group"></div>
      `;

      const optionsGrp = qBlock.querySelector('.c-options-group');
      cQ.options.forEach((opt, oIdx) => {
        const lbl = document.createElement('label');
        lbl.style.display = 'block';
        lbl.style.padding = '8px 12px';
        lbl.style.background = '#0f172a';
        lbl.style.borderRadius = '8px';
        lbl.style.marginBottom = '6px';
        lbl.style.cursor = 'pointer';
        lbl.innerHTML = `
          <input type="radio" name="cq_${qIdx}" value="${oIdx}" style="margin-right:8px;"> ${opt}
        `;
        lbl.querySelector('input').onchange = () => {
          answers[qIdx] = oIdx;
        };
        optionsGrp.appendChild(lbl);
      });

      qContainer.appendChild(qBlock);
    });

    closeBtn.onclick = () => modal.classList.add('hidden');

    submitBtn.onclick = () => {
      let score = 0;
      lesson.conceptualTest.forEach((cQ, qIdx) => {
        if (answers[qIdx] === cQ.correctIndex) score++;
      });
      modal.classList.add('hidden');
      alert(`Conceptual Challenge Test Result: You scored ${score} out of 5!`);
      addXP(score * 10);
      finishDayAndAskSwitch();
    };
  }

  // DASHBOARD GRAMMAR HUB RENDER
  function renderDashboardGrammar() {
    const container = document.getElementById('grammar-rules-accordion');
    container.innerHTML = '';

    globalGrammarHubData.forEach((mod, idx) => {
      const item = document.createElement('div');
      item.className = 'accordion-item';
      item.innerHTML = `
        <div class="accordion-header">
          <span>${mod.title}</span>
          <i class="fa-solid fa-chevron-down"></i>
        </div>
        <div class="accordion-body ${idx === 0 ? '' : 'hidden'}">
          ${mod.content}
        </div>
      `;
      item.querySelector('.accordion-header').onclick = () => {
        item.querySelector('.accordion-body').classList.toggle('hidden');
      };
      container.appendChild(item);
    });
  }

  // FAST NATIVE DICTIONARY SEARCH
  function setupDictionarySearch() {
    const input = document.getElementById('external-dict-input');
    const searchBtn = document.getElementById('btn-open-dictionary-com');
    const resultBox = document.getElementById('dictionary-result-box');
    const wordTitle = document.getElementById('dict-word-title');
    const wordPhonetic = document.getElementById('dict-word-phonetic');
    const audioBtn = document.getElementById('btn-dict-audio');
    const meaningsBox = document.getElementById('dict-word-meanings');
    const externalAnchor = document.getElementById('dict-external-anchor');

    searchBtn.onclick = () => {
      const query = input.value.trim();
      if (!query) return;

      externalAnchor.href = `https://www.dictionary.com/browse/${encodeURIComponent(query)}`;

      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(query)}`)
        .then(res => res.json())
        .then(data => {
          resultBox.classList.remove('hidden');
          if (Array.isArray(data) && data.length > 0) {
            const entry = data[0];
            wordTitle.textContent = entry.word;
            wordPhonetic.textContent = entry.phonetic || (entry.phonetics[0] ? entry.phonetics[0].text : '');

            const audioSrc = entry.phonetics.find(p => p.audio)?.audio;
            if (audioSrc) {
              audioBtn.classList.remove('hidden');
              audioBtn.onclick = () => new Audio(audioSrc).play();
            } else {
              audioBtn.classList.add('hidden');
            }

            meaningsBox.innerHTML = '';
            entry.meanings.forEach(m => {
              const mDiv = document.createElement('div');
              mDiv.className = 'margin-bottom-12';
              mDiv.innerHTML = `<h4 style="color:#fbbf24; text-transform:capitalize;">${m.partOfSpeech}</h4>`;
              const ul = document.createElement('ul');
              ul.style.paddingLeft = '20px';
              m.definitions.slice(0, 3).forEach(def => {
                ul.innerHTML += `<li>${def.definition}</li>`;
              });
              mDiv.appendChild(ul);
              meaningsBox.appendChild(mDiv);
            });
          } else {
            wordTitle.textContent = query;
            wordPhonetic.textContent = "";
            audioBtn.classList.add('hidden');
            meaningsBox.innerHTML = `<p style="color:#ef4444;">No native definitions found. Click below to search on Dictionary.com!</p>`;
          }
        })
        .catch(() => {
          resultBox.classList.remove('hidden');
          wordTitle.textContent = query;
          meaningsBox.innerHTML = `<p>Direct dictionary search available below:</p>`;
        });
    };
  }

  function addXP(amount) {
    state.xp += amount;
    document.getElementById('user-xp').textContent = state.xp;
    document.getElementById('profile-xp').textContent = state.xp;
  }

  function speakText(text) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  }
});
