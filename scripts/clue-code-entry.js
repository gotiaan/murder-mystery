// Expanded clue database for the murder mystery investigation
const clueDatabase = {
  "100001": "The conservatory door was jammed until well after first light, so Miss Scarlett cannot be the early-hour killer.",
  "100002": "Colonel Mustard's cufflinks were still in the drawing room during the late morning, not near the victim.",
  "100003": "Mrs. White's apron was dusted with flour at lunch, which places her below stairs rather than in the corridor.",
  "100004": "Mr. Green's boots carried terrace mud from the garden path, a route that skirts the victim's room.",
  "100005": "Mrs. Peacock's maid says the piano in the music room was still being played through tea time.",
  "100006": "Professor Plum was seen with the librarian in the study during the afternoon, far from the corridor.",
  "100007": "Dr. Black was occupied with a patient all through dinner, so he cannot be the dinner-time killer.",
  "100008": "Lady Lavender never left the ballroom during the evening reception, even when the house grew quiet.",
  "100009": "Prince Azure was in the chapel with the chaplain when the last guests were dispersing.",
  "100010": "Mrs. Meadow-Brook was writing letters in her suite when the midnight bell rang.",
  "100011": "The first footsteps were heard after the breakfast service, not before it.",
  "100012": "The victim's room was entered from the east corridor, not the terrace.",
  "100013": "A gold button found by the door matches no one except a guest who wore formal evening wear.",
  "100014": "The broken lamp was knocked over by someone who moved quickly and then left no further trace.",
  "100015": "The clock in the hall stopped with the house still in motion, meaning the act came after the public hours.",
  "100016": "The candlestick on the mantle was still warm, suggesting the crime happened after the last guest had gone.",
  "100017": "A single red smear on the carpet was not from the conservatory garden and points to a hallway encounter.",
  "100018": "The kitchen bell rang three times while the attack was taking place, so the killer was not in the kitchen.",
  "100019": "A witness saw a shadow cross the landing just after dinner, but it was too short to be the tall Colonel.",
  "100020": "The portrait in the corridor was hanging crooked, as though someone brushed past it in a hurry.",
  "100021": "The murder weapon was carried from the study, not brought in from the gardens.",
  "100022": "The victim's desk drawer was opened at a time when only one guest was known to be nearby.",
  "100023": "The servant who cleaned the east corridor reported no one passed through during the later afternoon.",
  "100024": "The lock on the victim's room clicked from the inside, which suggests someone already inside the room.",
  "100025": "A perfume scent on the sleeve matches the floral scent used by one guest and not the others.",
  "100026": "The witness at the chapel heard the bell ring before the hallway disturbance, placing the incident later.",
  "100027": "One of the suspects was never seen near the staircase after the music room rehearsal ended.",
  "100028": "The only guest whose story changes after midnight is the one whose room lies nearest the victim's.",
  "100029": "The final footprint was narrow, and it points to someone who wore polished shoes rather than muddy boots.",
  "100030": "The last public gathering ended before the corridor incident, so the killer had to be in the house after that.",
  "100031": "A note on the victim's bedside table was written in a hand that someone used only in the study.",
  "100032": "The corridor was quiet at the last hour, which rules out anyone still mixing with guests.",
  "100033": "The guest who had no alibi for the last hour had also been seen near the victim's doorway earlier that evening.",
  "100034": "The killer could not be the person still greeting guests in the ballroom when the disturbance began.",
  "100035": "The person who had access to the study and the corridor was the same guest who left the chapel late.",
  "100036": "The witness in the infirmary heard the crash but never saw a patient leave the room.",
  "100037": "The person from the terrace had mud on their soles, but the hallway scene held no garden soil.",
  "100038": "The only suspect with both a late-night proximity and a shaky alibi is the one who was closest to the victim's room.",
  "100039": "When the earlier alibis are compared, one guest still has no solid explanation for the final hour.",
  "100040": "The corridor disturbance happened after all the public activity had ended but before the house settled.",
  "100041": "That timing leaves only one suspect whose room and habits match the route taken.",
  "100042": "The victim's room was entered after the house had quieted, not during the busy afternoon.",
  "100043": "The witness heard the victim's bell just before the lamp was knocked over.",
  "100044": "The person who was in the study late was also the one whose account of the final hour is weakest.",
  "100045": "A later clue about the chapel bell and the corridor clock both point to the same narrow window.",
  "100046": "By now, the suspect list has collapsed to a single guest with both the motive and the access.",
  "100047": "The remaining suspect is the one who could reach the victim's room and still appear innocent to the public.",
  "100048": "The final set of clues all converge on one guest and one time slot.",
  "100049": "Every earlier alibi either fits a public room or ends before the house fell quiet.",
  "100050": "Only one combination fits all the evidence: Professor Plum at Midnight.",
};

function initCodeEntry() {
  const codeSlots = Array.from(document.querySelectorAll('.code-slot'));
  const submitButton = document.getElementById('submitCode');
  const resultDiv = document.getElementById('codeResult');
  const clueListDiv = document.getElementById('clueList');
  const showAllButton = document.getElementById('showAllClues');
  const showDoneButton = document.getElementById('showDoneClues');
  const showPendingButton = document.getElementById('showPendingClues');

  if (!submitButton) return;

  // Load previously collected clues from localStorage
  let collectedClues = JSON.parse(localStorage.getItem('murderyMysteryClues')) || {};
  let cluesDone = JSON.parse(localStorage.getItem('murderyMysteryCluesDone')) || {};
  let activeFilter = 'all';

  function setActiveFilter(filter) {
    activeFilter = filter;
    [showAllButton, showDoneButton, showPendingButton].forEach((button) => {
      button.classList.toggle('active', button.id === `show${filter.charAt(0).toUpperCase()}${filter.slice(1)}Clues`);
    });
    renderClues();
  }

  function renderClues() {
    if (Object.keys(collectedClues).length === 0) {
      clueListDiv.innerHTML = '<p>No clues collected yet. Enter a guest code to unlock clues.</p>';
      return;
    }

    const cluesHtml = Object.entries(collectedClues)
      .filter(([code, clueText]) => {
        const isDone = cluesDone[code] || false;
        if (activeFilter === 'done') return isDone;
        if (activeFilter === 'pending') return !isDone;
        return true;
      })
      .map(([code, clueText]) => {
        const isDone = cluesDone[code] || false;
        const doneClass = isDone ? 'done' : '';
        const tickDisplay = isDone ? '✓' : '';
        return `
          <button class="clue-item ${doneClass}" data-code="${code}" type="button" aria-label="Mark clue as done">
            <span class="clue-tick" aria-hidden="true">${tickDisplay}</span>
            <span class="clue-text"><strong>${code}:</strong> ${clueText}</span>
          </button>
        `;
      })
      .join('');
    
    clueListDiv.innerHTML = cluesHtml;

    // Attach click listeners to clue items
    document.querySelectorAll('.clue-item').forEach(button => {
      button.addEventListener('click', () => {
        const code = button.dataset.code;
        const nextState = !cluesDone[code];
        cluesDone[code] = nextState;
        localStorage.setItem('murderyMysteryCluesDone', JSON.stringify(cluesDone));
        button.classList.toggle('done', nextState);
        button.querySelector('.clue-tick').textContent = nextState ? '✓' : '';
      });
    });
  }

  if (showAllButton) {
    showAllButton.addEventListener('click', () => setActiveFilter('all'));
  }
  if (showDoneButton) {
    showDoneButton.addEventListener('click', () => setActiveFilter('done'));
  }
  if (showPendingButton) {
    showPendingButton.addEventListener('click', () => setActiveFilter('pending'));
  }

  // Initial render
  renderClues();

  submitButton.addEventListener('click', () => {
    const code = codeSlots.map((slot) => slot.value).join('').trim();
    resultDiv.classList.remove('success', 'error');
    resultDiv.textContent = '';

    if (code.length !== 6 || !/^\d{6}$/.test(code)) {
      resultDiv.classList.add('error');
      resultDiv.textContent = 'Please enter a valid 6-digit code.';
      codeSlots.forEach((slot) => {
        slot.value = '';
      });
      codeSlots[0]?.focus();
      return;
    }

    if (collectedClues[code]) {
      resultDiv.classList.add('error');
      resultDiv.textContent = 'You\'ve already collected this clue!';
      return;
    }

    if (clueDatabase[code]) {
      collectedClues[code] = clueDatabase[code];
      localStorage.setItem('murderyMysteryClues', JSON.stringify(collectedClues));
      
      resultDiv.classList.add('success');
      resultDiv.innerHTML = `<strong>Clue Unlocked:</strong> ${clueDatabase[code]}`;
      codeSlots.forEach((slot) => {
        slot.value = '';
      });
      codeSlots[0]?.focus();
      
      // Re-render the clue list
      renderClues();
    } else {
      resultDiv.classList.add('error');
      resultDiv.textContent = 'Code not recognized. Ask a guest for their code.';
    }
  });

  codeSlots.forEach((slot, index) => {
    slot.addEventListener('input', (event) => {
      const value = event.target.value.replace(/\D/g, '').slice(0, 1);
      event.target.value = value;

      if (value && index < codeSlots.length - 1) {
        codeSlots[index + 1].focus();
      }
    });

    slot.addEventListener('keydown', (event) => {
      if (event.key === 'Backspace' && !slot.value && index > 0) {
        codeSlots[index - 1].focus();
      }
    });
  });

  document.querySelector('.code-entry')?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      submitButton.click();
    }
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCodeEntry);
} else {
  initCodeEntry();
}
