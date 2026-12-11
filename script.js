
/* =========================================
   QUIZPOINT - JAVASCRIPT
   PART 1: QUESTION BANK
========================================= */

const questionBank = {

    Mathematics: [
        {
            q: "If 3x - 7 = 11, find x.",
            o: ["4", "5", "6", "7"],
            a: 2,
            e: "3x - 7 = 11, so 3x = 18 and x = 6."
        },
        {
            q: "Simplify: 2(3x - 4) + 5x.",
            o: ["11x - 8", "6x - 8", "11x + 8", "x - 8"],
            a: 0,
            e: "Expand: 6x - 8 + 5x = 11x - 8."
        },
        {
            q: "Find the sum of the first 10 terms of 2, 5, 8, 11, ...",
            o: ["145", "150", "155", "160"],
            a: 2,
            e: "S = n/2[2a + (n-1)d] = 5(4 + 27) = 155."
        },
        {
            q: "Solve x² - 5x + 6 = 0.",
            o: ["2 and 3", "-2 and -3", "1 and 6", "-1 and -6"],
            a: 0,
            e: "(x - 2)(x - 3) = 0. Therefore x = 2 or 3."
        },
        {
            q: "Evaluate sin 30° + cos 60°.",
            o: ["0", "1/2", "1", "2"],
            a: 2,
            e: "1/2 + 1/2 = 1."
        },
        {
            q: "An article bought for ₦8,000 is sold for ₦10,000. Find the percentage profit.",
            o: ["20%", "25%", "30%", "40%"],
            a: 1,
            e: "Profit = ₦2,000. Percentage = 2000/8000 × 100 = 25%."
        },
        {
            q: "Find the gradient of the line joining (2, 3) and (4, 7).",
            o: ["1", "2", "3", "4"],
            a: 1,
            e: "Gradient = (7 - 3)/(4 - 2) = 2."
        },
        {
            q: "If log₁₀ 1000 = x, find x.",
            o: ["1", "2", "3", "4"],
            a: 2,
            e: "10³ = 1000, therefore x = 3."
        },
        {
            q: "Find the mean of 4, 6, 8, 10 and 12.",
            o: ["6", "7", "8", "9"],
            a: 2,
            e: "Mean = 40/5 = 8."
        },
        {
            q: "What is the probability of getting a head when a fair coin is tossed once?",
            o: ["0", "1/4", "1/2", "1"],
            a: 2,
            e: "There are two equally likely outcomes. Probability = 1/2."
        },
        {
            q: "Find the area of a circle with radius 7 cm. Take π = 22/7.",
            o: ["44 cm²", "88 cm²", "154 cm²", "308 cm²"],
            a: 2,
            e: "Area = πr² = 22/7 × 49 = 154 cm²."
        },
        {
            q: "Evaluate ∫(6x² + 4x) dx.",
            o: [
                "2x³ + 2x² + C",
                "3x³ + 4x² + C",
                "2x³ + 4x + C",
                "6x³ + 2x² + C"
            ],
            a: 0,
            e: "Integrating term by term gives 2x³ + 2x² + C."
        },
        {
            q: "If 2ˣ = 32, find x.",
            o: ["3", "4", "5", "6"],
            a: 2,
            e: "Since 2⁵ = 32, x = 5."
        },
        {
            q: "Find the determinant of [[2, 3], [1, 4]].",
            o: ["3", "5", "8", "11"],
            a: 1,
            e: "Determinant = (2 × 4) - (3 × 1) = 5."
        },
        {
            q: "A bag contains 3 red balls and 2 blue balls. Find the probability of selecting a blue ball.",
            o: ["1/5", "2/5", "3/5", "4/5"],
            a: 1,
            e: "Probability = 2/5."
        }
    ],

    "English Language": [
        {
            q: "Choose the word nearest in meaning to 'Abundant'.",
            o: ["Scarce", "Plentiful", "Limited", "Rare"],
            a: 1,
            e: "Abundant means existing in large quantities."
        },
        {
            q: "Choose the opposite of 'Hostile'.",
            o: ["Unfriendly", "Aggressive", "Friendly", "Violent"],
            a: 2,
            e: "Hostile means unfriendly; its opposite is friendly."
        },
        {
            q: "Neither the teacher nor the students _____ present.",
            o: ["was", "is", "were", "has"],
            a: 2,
            e: "The verb agrees with the nearer subject, students."
        },
        {
            q: "Choose the correct sentence.",
            o: [
                "She have gone home.",
                "She has gone home.",
                "She having gone home.",
                "She gone home."
            ],
            a: 1,
            e: "She is singular, so 'has' is correct."
        },
        {
            q: "Identify the noun: 'The children played happily.'",
            o: ["Played", "Happily", "The", "Children"],
            a: 3,
            e: "Children names people and is a noun."
        },
        {
            q: "Choose the correct spelling.",
            o: ["Accomodation", "Acommodation", "Accommodation", "Acomodation"],
            a: 2,
            e: "The correct spelling is accommodation."
        },
        {
            q: "To hit the nail on the head means to:",
            o: [
                "Make a mistake",
                "Say exactly the right thing",
                "Work carelessly",
                "Become angry"
            ],
            a: 1,
            e: "The idiom means to identify or describe something exactly."
        },
        {
            q: "You are coming, _____?",
            o: ["are you", "isn't it", "aren't you", "don't you"],
            a: 2,
            e: "A positive statement takes a negative question tag."
        },
        {
            q: "Which of these is a conjunction?",
            o: ["Beautiful", "Although", "Quickly", "Table"],
            a: 1,
            e: "Although is a subordinating conjunction."
        },
        {
            q: "Choose the correct passive form of 'The boy kicked the ball.'",
            o: [
                "The ball kicked the boy.",
                "The ball was kicked by the boy.",
                "The boy was kicked by the ball.",
                "The ball is kicking the boy."
            ],
            a: 1,
            e: "The object becomes the subject in the passive construction."
        },
        {
            q: "Which word has the same vowel sound as 'Seat'?",
            o: ["Sit", "Set", "Beat", "Sat"],
            a: 2,
            e: "Seat and beat contain the same long vowel sound."
        },
        {
            q: "A person who writes plays is called a:",
            o: ["Novelist", "Playwright", "Poet", "Journalist"],
            a: 1,
            e: "A playwright writes plays."
        },
        {
            q: "Choose the correct reported speech: He said, 'I am tired.'",
            o: [
                "He said that I am tired.",
                "He said that he was tired.",
                "He said that he is tired.",
                "He said he tired."
            ],
            a: 1,
            e: "Am changes to was and I changes to he."
        },
        {
            q: "Identify the adverb: 'She spoke softly.'",
            o: ["She", "Spoke", "Softly", "None"],
            a: 2,
            e: "Softly describes how she spoke."
        },
        {
            q: "The book is _____ the table.",
            o: ["At", "On", "Into", "Between"],
            a: 1,
            e: "On is the correct preposition."
        }
    ],

    Chemistry: [
        {
            q: "What is the atomic number of an element?",
            o: [
                "Number of neutrons",
                "Number of protons",
                "Number of shells",
                "Number of isotopes"
            ],
            a: 1,
            e: "Atomic number is the number of protons."
        },
        {
            q: "Which of these is a noble gas?",
            o: ["Oxygen", "Nitrogen", "Argon", "Hydrogen"],
            a: 2,
            e: "Argon belongs to Group 18."
        },
        {
            q: "What is the formula of calcium carbonate?",
            o: ["CaO", "CaCO₃", "CaCl₂", "CaSO₄"],
            a: 1,
            e: "The formula is CaCO₃."
        },
        {
            q: "A solution with pH 2 is:",
            o: ["Neutral", "Alkaline", "Acidic", "A salt"],
            a: 2,
            e: "A pH below 7 indicates acidity."
        },
        {
            q: "Which particle has a negative charge?",
            o: ["Proton", "Neutron", "Electron", "Nucleus"],
            a: 2,
            e: "An electron carries a negative charge."
        },
        {
            q: "A bond formed by sharing electrons is called:",
            o: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
            a: 1,
            e: "Covalent bonding involves sharing electron pairs."
        },
        {
            q: "Which gas is released when an acid reacts with a carbonate?",
            o: ["Oxygen", "Hydrogen", "Carbon dioxide", "Nitrogen"],
            a: 2,
            e: "Acid + carbonate produces salt, water and carbon dioxide."
        },
        {
            q: "What is the oxidation number of oxygen in most compounds?",
            o: ["-2", "-1", "+1", "+2"],
            a: 0,
            e: "Oxygen usually has oxidation number -2."
        },
        {
            q: "Which method separates crude oil into fractions?",
            o: [
                "Filtration",
                "Crystallisation",
                "Fractional distillation",
                "Sublimation"
            ],
            a: 2,
            e: "The fractions have different boiling points."
        },
        {
            q: "Find the molar mass of H₂O. (H = 1, O = 16)",
            o: ["16 g/mol", "17 g/mol", "18 g/mol", "20 g/mol"],
            a: 2,
            e: "2(1) + 16 = 18 g/mol."
        },
        {
            q: "Which is a chemical change?",
            o: ["Melting ice", "Boiling water", "Rusting iron", "Breaking glass"],
            a: 2,
            e: "Rusting forms a new substance, iron oxide."
        },
        {
            q: "Which catalyst is used in the Haber process?",
            o: ["Copper", "Iron", "Nickel", "Platinum"],
            a: 1,
            e: "The Haber process uses iron as its catalyst."
        },
        {
            q: "Which gas turns limewater milky?",
            o: ["Oxygen", "Hydrogen", "Carbon dioxide", "Chlorine"],
            a: 2,
            e: "Carbon dioxide forms calcium carbonate in limewater."
        },
        {
            q: "What is the electronic configuration of sodium (atomic number 11)?",
            o: ["2, 8, 1", "2, 7, 2", "2, 8, 2", "2, 9"],
            a: 0,
            e: "Sodium has 11 electrons arranged 2, 8, 1."
        },
        {
            q: "What occurs at the cathode during electrolysis?",
            o: ["Oxidation", "Reduction", "Combustion", "Neutralisation"],
            a: 1,
            e: "Reduction occurs at the cathode."
        }
    ],

    Physics: [
        {
            q: "What is the SI unit of force?",
            o: ["Joule", "Newton", "Watt", "Pascal"],
            a: 1,
            e: "Force is measured in newtons."
        },
        {
            q: "A body travels 100 m in 20 seconds. Find its average speed.",
            o: ["2 m/s", "4 m/s", "5 m/s", "10 m/s"],
            a: 2,
            e: "Speed = distance/time = 100/20 = 5 m/s."
        },
        {
            q: "Which instrument measures electric current?",
            o: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"],
            a: 1,
            e: "An ammeter measures electric current."
        },
        {
            q: "Acceleration due to gravity near Earth's surface is approximately:",
            o: ["4.9 m/s²", "8.0 m/s²", "9.8 m/s²", "12.0 m/s²"],
            a: 2,
            e: "The approximate value is 9.8 m/s²."
        },
        {
            q: "Which is a scalar quantity?",
            o: ["Velocity", "Force", "Acceleration", "Mass"],
            a: 3,
            e: "Mass has magnitude but no direction."
        },
        {
            q: "Calculate the work done by a 10 N force moving an object 5 m in its direction.",
            o: ["2 J", "15 J", "50 J", "100 J"],
            a: 2,
            e: "Work = force × distance = 10 × 5 = 50 J."
        },
        {
            q: "The SI unit of power is:",
            o: ["Watt", "Joule", "Newton", "Coulomb"],
            a: 0,
            e: "Power is measured in watts."
        },
        {
            q: "Which lens corrects short-sightedness?",
            o: ["Convex", "Concave", "Cylindrical", "Plane glass"],
            a: 1,
            e: "A concave lens diverges light rays."
        },
        {
            q: "Find the frequency of a wave with period 0.2 seconds.",
            o: ["2 Hz", "4 Hz", "5 Hz", "10 Hz"],
            a: 2,
            e: "Frequency = 1/period = 5 Hz."
        },
        {
            q: "Which material is a good electrical insulator?",
            o: ["Copper", "Aluminium", "Rubber", "Iron"],
            a: 2,
            e: "Rubber resists the flow of electric current."
        },
        {
            q: "Pressure is defined as:",
            o: [
                "Force × area",
                "Force / area",
                "Area / force",
                "Mass × velocity"
            ],
            a: 1,
            e: "Pressure = force divided by area."
        },
        {
            q: "What energy is stored in a stretched spring?",
            o: [
                "Chemical energy",
                "Elastic potential energy",
                "Nuclear energy",
                "Sound energy"
            ],
            a: 1,
            e: "A stretched spring stores elastic potential energy."
        },
        {
            q: "What happens to the resistance of a metallic conductor as temperature increases?",
            o: [
                "It decreases",
                "It increases",
                "It remains constant",
                "It becomes zero"
            ],
            a: 1,
            e: "The resistance of most metals increases with temperature."
        },
        {
            q: "The image formed by a plane mirror is:",
            o: [
                "Real and inverted",
                "Virtual and erect",
                "Real and enlarged",
                "Virtual and inverted"
            ],
            a: 1,
            e: "A plane mirror produces a virtual, erect image."
        },
        {
            q: "A transformer works on the principle of:",
            o: [
                "Electrolysis",
                "Electromagnetic induction",
                "Thermal expansion",
                "Radioactivity"
            ],
            a: 1,
            e: "A transformer works through electromagnetic induction."
        }
    ],

    Biology: [
        {
            q: "The basic structural and functional unit of life is the:",
            o: ["Tissue", "Organ", "Cell", "System"],
            a: 2,
            e: "The cell is the basic unit of life."
        },
        {
            q: "Which organelle is responsible for photosynthesis?",
            o: ["Mitochondrion", "Chloroplast", "Ribosome", "Nucleus"],
            a: 1,
            e: "Chloroplasts contain chlorophyll."
        },
        {
            q: "Which blood cells transport oxygen?",
            o: [
                "White blood cells",
                "Platelets",
                "Red blood cells",
                "Lymphocytes"
            ],
            a: 2,
            e: "Red blood cells contain haemoglobin."
        },
        {
            q: "The functional unit of the kidney is the:",
            o: ["Neuron", "Nephron", "Alveolus", "Villus"],
            a: 1,
            e: "The nephron filters blood and forms urine."
        },
        {
            q: "Which plant structure absorbs most water from the soil?",
            o: ["Leaf", "Stem", "Root hair", "Flower"],
            a: 2,
            e: "Root hairs provide a large surface area for absorption."
        },
        {
            q: "The process by which green plants manufacture food is:",
            o: ["Respiration", "Photosynthesis", "Transpiration", "Fermentation"],
            a: 1,
            e: "Photosynthesis uses light energy to manufacture food."
        },
        {
            q: "Which of these is a producer?",
            o: ["Lion", "Grass", "Goat", "Fungus"],
            a: 1,
            e: "Grass produces its own food through photosynthesis."
        },
        {
            q: "The male reproductive cell in humans is called:",
            o: ["Ovum", "Zygote", "Sperm cell", "Embryo"],
            a: 2,
            e: "The sperm cell is the male gamete."
        },
        {
            q: "Which vitamin is produced in the skin through sunlight exposure?",
            o: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
            a: 3,
            e: "Sunlight enables the skin to produce vitamin D."
        },
        {
            q: "Which blood vessel carries blood away from the heart?",
            o: ["Vein", "Artery", "Capillary", "Venule"],
            a: 1,
            e: "Arteries carry blood away from the heart."
        },
        {
            q: "The green pigment in plants is:",
            o: ["Haemoglobin", "Melanin", "Chlorophyll", "Carotene"],
            a: 2,
            e: "Chlorophyll absorbs light for photosynthesis."
        },
        {
            q: "Which organism is a decomposer?",
            o: ["Grass", "Mushroom", "Eagle", "Rabbit"],
            a: 1,
            e: "Mushrooms break down dead organic matter."
        },
        {
            q: "The genetic material in most living organisms is:",
            o: ["Protein", "DNA", "Starch", "Glucose"],
            a: 1,
            e: "DNA carries hereditary information."
        },
        {
            q: "Which part of the brain controls balance and coordination?",
            o: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
            a: 1,
            e: "The cerebellum coordinates movement and balance."
        },
        {
            q: "The transfer of pollen from anther to stigma is:",
            o: ["Fertilisation", "Germination", "Pollination", "Dispersal"],
            a: 2,
            e: "Pollination is the transfer of pollen from anther to stigma."
        }
    ]

};

/* END OF PART 1 */

/* =========================================
   QUIZPOINT
   PART 2: APPLICATION AND LOGIN
========================================= */


/* 1. APPLICATION SETTINGS */

const EXAM_DURATION = 10 * 60;

const STORAGE_KEYS = {
    user: "quizpoint_student",
    attempts: "quizpoint_attempts"
};


/* 2. APPLICATION STATE */

let currentStudent =
    localStorage.getItem(STORAGE_KEYS.user) || "";

let selectedSubject = "";

let currentQuestionIndex = 0;

let studentAnswers = [];

let timeLeft = EXAM_DURATION;

let timerInterval = null;

let examActive = false;

let lastResult = null;

let notificationTimeout;


/* 3. ELEMENT SELECTOR */

function get(id) {
    return document.getElementById(id);
}


/* 4. PAGE NAVIGATION */

function showPage(pageId) {

    document.querySelectorAll(".page-section").forEach(page => {
        page.classList.remove("active-page");
    });

    const selectedPage = get(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* 5. NOTIFICATION SYSTEM */

function notify(message) {

    const notification = get("notification");

    if (!notification) return;

    notification.textContent = message;

    notification.classList.remove("hidden");

    notification.style.display = "block";

    clearTimeout(notificationTimeout);

    notificationTimeout = setTimeout(() => {

        notification.classList.add("hidden");

        notification.style.display = "";

    }, 3000);

}


/* 6. STORAGE FUNCTIONS */

function getAttempts() {

    try {

        return JSON.parse(
            localStorage.getItem(STORAGE_KEYS.attempts) || "[]"
        );

    } catch (error) {

        return [];

    }

}


function saveAttempts(attempts) {

    localStorage.setItem(
        STORAGE_KEYS.attempts,
        JSON.stringify(attempts)
    );

}


/* 7. NAVIGATION DISPLAY */

function updateNavigation() {

    const guestActions = get("guestActions");

    const userNavActions = get("userNavActions");

    if (currentStudent) {

        guestActions?.classList.add("hidden");

        userNavActions?.classList.remove("hidden");

        if (get("navUserName")) {

            get("navUserName").textContent = currentStudent;

        }

    } else {

        guestActions?.classList.remove("hidden");

        userNavActions?.classList.add("hidden");

    }

}


/* 8. STUDENT LOGIN */

function loginStudent(event) {

    event.preventDefault();

    const name = get("studentName").value.trim();

    if (name.length < 2) {

        notify("Please enter your name.");

        return;

    }

    currentStudent = name;

    localStorage.setItem(
        STORAGE_KEYS.user,
        currentStudent
    );

    updateNavigation();

    updateDashboard();

    if (get("studentWelcomeName")) {

        get("studentWelcomeName").textContent = currentStudent;

    }

    notify("Welcome to QuizPoint, " + currentStudent + "!");

    showPage("studentDashboard");

}


/* 9. DISPLAY SUBJECTS */

function renderSubjects() {

    const subjectGrid = get("subjectGrid");

    if (!subjectGrid) return;

    subjectGrid.innerHTML = "";

    Object.keys(questionBank).forEach(subject => {

        const card = document.createElement("div");

        card.className = "subject-card";

        const heading = document.createElement("h3");

        heading.textContent = subject;

        const description = document.createElement("p");

        description.textContent = "15 practice questions";

        const duration = document.createElement("p");

        duration.textContent = "Time: 10 minutes";

        const button = document.createElement("button");

        button.type = "button";

        button.textContent = "Start Practice";

        button.addEventListener("click", () => {

            chooseSubject(subject);

        });

        card.append(
            heading,
            description,
            duration,
            button
        );

        subjectGrid.appendChild(card);

    });

}


/* 10. SELECT SUBJECT */

function chooseSubject(subject) {

    if (!questionBank[subject]) {

        notify("Please select a valid subject.");

        return;

    }

    if (!currentStudent) {

        notify("Please log in first.");

        showPage("authPage");

        return;

    }

    selectedSubject = subject;

    get("instructionSubject").textContent = subject;

    showPage("instructionsPage");

}


/* END OF PART 2 */

/* =========================================
   QUIZPOINT
   PART 3: EXAMINATION SYSTEM
========================================= */


/* 1. START EXAM */

function beginExam() {

    if (!selectedSubject || !questionBank[selectedSubject]) {
        notify("Please select a subject first.");
        return;
    }

    clearInterval(timerInterval);

    currentQuestionIndex = 0;

    studentAnswers = new Array(
        questionBank[selectedSubject].length
    ).fill(null);

    timeLeft = EXAM_DURATION;

    examActive = true;

    showPage("examPage");

    get("examSubjectTitle").textContent = selectedSubject;

    renderQuestion();

    updateTimerDisplay();

    startTimer();

}


/* 2. DISPLAY QUESTION */

function renderQuestion() {

    const questions = questionBank[selectedSubject];

    const question = questions[currentQuestionIndex];

    if (!question) return;

    get("questionText").textContent =
        (currentQuestionIndex + 1) + ". " + question.q;

    get("questionProgress").textContent =
        "Question " + (currentQuestionIndex + 1) +
        " of " + questions.length;

    const answerOptions = get("answerOptions");

    answerOptions.innerHTML = "";

    question.o.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "answer-option";

        const letter = String.fromCharCode(65 + index);

        button.textContent = letter + ". " + option;

        if (studentAnswers[currentQuestionIndex] === index) {

            button.classList.add("selected");

        }

        button.addEventListener("click", () => {

            selectAnswer(index);

        });

        answerOptions.appendChild(button);

    });

    get("previousQuestionBtn").disabled =
        currentQuestionIndex === 0;

    get("nextQuestionBtn").disabled =
        currentQuestionIndex === questions.length - 1;

    updateQuestionPalette();

    updateProgress();

}


/* 3. SELECT ANSWER */

function selectAnswer(answerIndex) {

    if (!examActive) return;

    studentAnswers[currentQuestionIndex] = answerIndex;

    renderQuestion();

}


/* 4. PREVIOUS QUESTION */

function previousQuestion() {

    if (currentQuestionIndex > 0) {

        currentQuestionIndex--;

        renderQuestion();

    }

}


/* 5. NEXT QUESTION */

function nextQuestion() {

    const questions = questionBank[selectedSubject];

    if (currentQuestionIndex < questions.length - 1) {

        currentQuestionIndex++;

        renderQuestion();

    }

}


/* 6. QUESTION NUMBER PALETTE */

function updateQuestionPalette() {

    const grid = get("questionNumberGrid");

    grid.innerHTML = "";

    studentAnswers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "question-number";

        button.textContent = index + 1;

        if (answer !== null) {

            button.classList.add("answered");

        }

        if (index === currentQuestionIndex) {

            button.classList.add("current");

        }

        button.addEventListener("click", () => {

            currentQuestionIndex = index;

            renderQuestion();

        });

        grid.appendChild(button);

    });

    const answered = studentAnswers.filter(
        answer => answer !== null
    ).length;

    const remaining = studentAnswers.length - answered;

    get("paletteAnswered").textContent =
        "Answered: " + answered;

    get("paletteRemaining").textContent =
        "Remaining: " + remaining;

}


/* 7. EXAM PROGRESS */

function updateProgress() {

    const total = questionBank[selectedSubject].length;

    const answered = studentAnswers.filter(
        answer => answer !== null
    ).length;

    const percentage = (answered / total) * 100;

    get("examProgressFill").style.width =
        percentage + "%";

}


/* 8. TIMER DISPLAY */

function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    const formattedTime =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    get("examTimer").textContent = formattedTime;

    if (timeLeft <= 60) {

        get("examTimer").style.color = "#dc2626";

    } else {

        get("examTimer").style.color = "";

    }

}


/* 9. START COUNTDOWN */

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        if (!examActive) {

            clearInterval(timerInterval);

            return;

        }

        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            notify("Time is up! Your exam is being submitted.");

            submitExam(true);

        }

    }, 1000);

}


/* 10. SUBMISSION CONFIRMATION */

function openSubmitConfirmation() {

    if (!examActive) return;

    const unanswered = studentAnswers.filter(
        answer => answer === null
    ).length;

    const modal = get("submitConfirmation");

    const message = modal.querySelector(".modal-content p");

    if (message) {

        message.textContent = unanswered > 0
            ? "You have " + unanswered +
              " unanswered questions. Are you sure you want to submit?"
            : "You have answered all questions. Are you ready to submit?";

    }

    modal.classList.remove("hidden");

}


function closeSubmitConfirmation() {

    get("submitConfirmation").classList.add("hidden");

}


/* 11. SUBMIT EXAM */

function submitExam(automatic = false) {

    if (!examActive) return;

    clearInterval(timerInterval);

    examActive = false;

    closeSubmitConfirmation();

    const questions = questionBank[selectedSubject];

    let correct = 0;

    let wrong = 0;

    let unanswered = 0;

    questions.forEach((question, index) => {

        const answer = studentAnswers[index];

        if (answer === null) {

            unanswered++;

        } else if (answer === question.a) {

            correct++;

        } else {

            wrong++;

        }

    });

    const total = questions.length;

    const percentage = Math.round((correct / total) * 100);

    lastResult = {
        student: currentStudent,
        subject: selectedSubject,
        correct: correct,
        wrong: wrong,
        unanswered: unanswered,
        total: total,
        percentage: percentage,
        answers: [...studentAnswers],
        date: new Date().toLocaleString()
    };

    saveResult(lastResult);

    displayResults();

    if (automatic) {

        notify("Your time has ended. Exam submitted.");

    }

}


/* 12. SAVE EXAM RESULT */

function saveResult(result) {

    const attempts = getAttempts();

    attempts.unshift(result);

    saveAttempts(attempts);

}


/* END OF PART 3 */

/* =========================================
   QUIZPOINT
   PART 4: RESULTS AND FINAL CONNECTIONS
========================================= */


/* 1. DISPLAY RESULTS */

function displayResults() {

    if (!lastResult) return;

    get("resultScore").textContent =
        lastResult.correct + " / " + lastResult.total;

    get("resultPercentage").textContent =
        lastResult.percentage + "%";

    get("correctAnswers").textContent =
        lastResult.correct;

    get("wrongAnswers").textContent =
        lastResult.wrong;

    get("unansweredQuestions").textContent =
        lastResult.unanswered;

    let remark = "";

    if (lastResult.percentage >= 80) {

        remark = "Excellent performance!";

    } else if (lastResult.percentage >= 60) {

        remark = "Good work! Keep improving.";

    } else if (lastResult.percentage >= 40) {

        remark = "Fair attempt. More practice will help.";

    } else {

        remark = "Keep studying and try again.";

    }

    get("resultRemark").textContent = remark;

    renderAnswerReview();

    showPage("resultsPage");

}


/* 2. ANSWER REVIEW */

function renderAnswerReview() {

    const container = get("answerReviewContainer");

    container.innerHTML = "";

    const questions = questionBank[lastResult.subject];

    questions.forEach((question, index) => {

        const selectedAnswer = lastResult.answers[index];

        const correctAnswer = question.a;

        const item = document.createElement("div");

        item.className = "review-item";

        const heading = document.createElement("h3");

        heading.textContent =
            "Question " + (index + 1);

        const questionText = document.createElement("p");

        questionText.textContent = question.q;

        const yourAnswer = document.createElement("p");

        yourAnswer.textContent =
            "Your answer: " +
            (selectedAnswer === null
                ? "Not answered"
                : String.fromCharCode(65 + selectedAnswer) +
                  ". " + question.o[selectedAnswer]);

        const correctText = document.createElement("p");

        correctText.textContent =
            "Correct answer: " +
            String.fromCharCode(65 + correctAnswer) +
            ". " + question.o[correctAnswer];

        const explanation = document.createElement("p");

        explanation.textContent =
            "Explanation: " + question.e;

        if (selectedAnswer === correctAnswer) {

            yourAnswer.classList.add("correct-answer");

        } else {

            yourAnswer.classList.add("wrong-answer");

        }

        item.append(
            heading,
            questionText,
            yourAnswer,
            correctText,
            explanation
        );

        container.appendChild(item);

    });

}


/* 3. UPDATE DASHBOARD */

function updateDashboard() {

    if (!currentStudent) return;

    get("studentWelcomeName").textContent = currentStudent;

    const attempts = getAttempts().filter(
        attempt => attempt.student === currentStudent
    );

    get("totalAttempts").textContent = attempts.length;

    let average = 0;

    if (attempts.length > 0) {

        const totalScore = attempts.reduce(
            (sum, attempt) => sum + attempt.percentage,
            0
        );

        average = Math.round(totalScore / attempts.length);

    }

    get("averageScore").textContent = average + "%";

    renderRecentAttempts(attempts);

}


/* 4. RECENT ATTEMPTS */

function renderRecentAttempts(attempts) {

    const tableBody = get("recentAttemptsBody");

    tableBody.innerHTML = "";

    if (attempts.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.textContent = "No examination attempts yet.";

        row.appendChild(cell);

        tableBody.appendChild(row);

        return;

    }

    attempts.slice(0, 5).forEach(attempt => {

        const row = document.createElement("tr");

        const subjectCell = document.createElement("td");

        subjectCell.textContent = attempt.subject;

        const scoreCell = document.createElement("td");

        scoreCell.textContent =
            attempt.correct + "/" + attempt.total;

        const percentageCell = document.createElement("td");

        percentageCell.textContent =
            attempt.percentage + "%";

        const dateCell = document.createElement("td");

        dateCell.textContent = attempt.date;

        row.append(
            subjectCell,
            scoreCell,
            percentageCell,
            dateCell
        );

        tableBody.appendChild(row);

    });

}


/* 5. RETRY EXAM */

function retryExam() {

    if (!selectedSubject) return;

    showPage("instructionsPage");

}


/* 6. RETURN TO DASHBOARD */

function returnToDashboard() {

    updateDashboard();

    showPage("studentDashboard");

}


/* 7. CANCEL EXAM */

function cancelExam() {

    if (examActive) {

        const confirmed = window.confirm(
            "Are you sure you want to leave this examination? Your current answers will not be saved."
        );

        if (!confirmed) return;

    }

    clearInterval(timerInterval);

    examActive = false;

    selectedSubject = "";

    returnToDashboard();

}


/* 8. LOGOUT */

function logoutStudent() {

    if (examActive) {

        notify("Please finish or leave your examination first.");

        return;

    }

    currentStudent = "";

    localStorage.removeItem(STORAGE_KEYS.user);

    updateNavigation();

    showPage("homePage");

    notify("You have logged out.");

}


/* 9. BUTTON CONNECTIONS */

get("loginForm").addEventListener(
    "submit",
    loginStudent
);


get("navLoginBtn").addEventListener(
    "click",
    () => showPage("authPage")
);


get("heroRegisterBtn").addEventListener(
    "click",
    () => showPage("authPage")
);


get("heroLoginBtn").addEventListener(
    "click",
    () => showPage("authPage")
);


get("brandHome").addEventListener(
    "click",
    () => {
        if (currentStudent) {
            returnToDashboard();
        } else {
            showPage("homePage");
        }
    }
);


get("navDashboardBtn").addEventListener(
    "click",
    returnToDashboard
);


get("logoutBtn").addEventListener(
    "click",
    logoutStudent
);


get("beginExamBtn").addEventListener(
    "click",
    beginExam
);


get("cancelExamBtn").addEventListener(
    "click",
    cancelExam
);


get("previousQuestionBtn").addEventListener(
    "click",
    previousQuestion
);


get("nextQuestionBtn").addEventListener(
    "click",
    nextQuestion
);


get("submitExamBtn").addEventListener(
    "click",
    openSubmitConfirmation
);


get("cancelSubmitBtn").addEventListener(
    "click",
    closeSubmitConfirmation
);


get("confirmSubmitBtn").addEventListener(
    "click",
    () => submitExam(false)
);


get("resultDashboardBtn").addEventListener(
    "click",
    returnToDashboard
);


get("retryExamBtn").addEventListener(
    "click",
    retryExam
);


/* 10. INITIALIZE WEBSITE */

function initializeQuizPoint() {

    renderSubjects();

    updateNavigation();

    if (currentStudent) {

        updateDashboard();

        showPage("studentDashboard");

    } else {

        showPage("homePage");

    }

}


/* START QUIZPOINT */

initializeQuizPoint();


/* END OF PART 4 */


/* =========================================
   END OF QUIZPOINT JAVASCRIPT
========================================= */
