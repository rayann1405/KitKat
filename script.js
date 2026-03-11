// multi: true = select 2 correct answers (array); otherwise single answer index
const CATEGORIES = {
  "UX Fundamentals":     "#f0e040",
  "UCD Process":         "#ff6b35",
  "UX Research":         "#60a5fa",
  "Wireframes & IA":     "#a78bfa",
  "Usability & Testing": "#4ade80"
};

const ALL_QUESTIONS = [

  // ══ UX FUNDAMENTALS ══
  {
    cat: "UX Fundamentals",
    q: "Which of the following statements is correct about UX design? (Select TWO)",
    opts: [
      "UX design focuses on the coding and programming of software applications based on a prototype.",
      "UX design focuses on how users will engage with products, by organizing all aspects for a meaningful user experience.",
      "UX design focuses on researching the user's needs and creating the IA.",
      "UX design focuses on the whole experience of the user journey, from start to finish."
    ],
    multi: true,
    a: [1, 3],
    expl: "UX design is about organizing all aspects of a product to create a meaningful user experience AND covering the entire user journey from start to finish. It is not limited to coding or solely to research/IA."
  },
  {
    cat: "UX Fundamentals",
    q: "Which of the following statements is correct about the difference between UI and UX design?",
    opts: [
      "UI design involves creating wireframes and prototypes, while UX design involves graphic design and animations.",
      "UI design considers the functionality of the product, while UX design emphasizes the color scheme and typography.",
      "UI design focuses on user interactions, while UX design focuses on product research.",
      "UI design creates inclusive, accessible, pleasant, and aesthetically pleasing digital interfaces, while UX design focuses on making the entire user experience positive, from start to finish."
    ],
    a: 3,
    expl: "UI design is about the look and feel of digital interfaces — making them inclusive, accessible, and visually pleasing. UX design is broader: it covers the whole experience from start to finish, including research, strategy, and flows."
  },
  {
    cat: "UX Fundamentals",
    q: "Which fundamental concept of UX design organizes and structures information in a way that users can easily find what they need?",
    opts: [
      "Interactive design",
      "Accessibility",
      "Information architecture (IA)",
      "Usability"
    ],
    a: 2,
    expl: "Information Architecture (IA) is the practice of organizing, structuring, and labeling content so users can find information easily. Accessibility, usability, and interactive design are related but serve different purposes."
  },
  {
    cat: "UX Fundamentals",
    q: "Fill in the blank: The UCD process is __________ so UX designers can continuously gather and fix elements based on user feedback to ensure the final product meets user needs and provides an ideal user experience.",
    opts: ["accessible", "intuitive", "interactive", "iterative"],
    a: 3,
    expl: "The UCD (User-Centered Design) process is iterative — meaning designers continuously loop through stages, gather feedback, and make improvements until the product truly meets user needs."
  },
  {
    cat: "UX Fundamentals",
    q: "What does UX design primarily aim to improve?",
    opts: [
      "The visual aesthetics of a digital product",
      "The interaction between users and products or services",
      "The back-end programming of applications",
      "The marketing strategy of a company"
    ],
    a: 1,
    expl: "UX design focuses on improving the interaction between people and products or services. UX designers aim to improve user satisfaction by understanding behaviors and preferences and creating user-friendly experiences."
  },
  {
    cat: "UX Fundamentals",
    q: "Which of the following best describes 'usability' in UX design?",
    opts: [
      "The visual appeal of an interface",
      "The ease with which users can learn and use a product to achieve their goals",
      "The speed at which a page loads",
      "The number of features a product has"
    ],
    a: 1,
    expl: "Usability refers to how easy and efficient it is for users to learn and use a product to accomplish their goals. It is a core quality of a well-designed user experience."
  },
  {
    cat: "UX Fundamentals",
    q: "Which of the following is an example of a 'dark pattern' in UX?",
    opts: [
      "A button that turns grey when hovered",
      "A site that uses dark background colors",
      "A subscription page that deliberately hides the 'Cancel' option to prevent users from opting out",
      "An interface that uses too many fonts"
    ],
    a: 2,
    expl: "A dark pattern is a deceptive design technique that manipulates users into taking actions they might not otherwise take — like hiding a cancel button to prevent unsubscribing."
  },

  // ══ UCD PROCESS ══
  {
    cat: "UCD Process",
    q: "Zeyad is a UX designer working on an exercise app. He just completed a report that analyzes the users, including their preferences, pain points, and times they'll use the app. What is the next step in the UCD process he should perform?",
    opts: [
      "The evaluate step — to work with users to try out the app and assess the effectiveness of the design.",
      "The implement step — to develop the app with the team's developers.",
      "The design step — to create a prototype of the app to make sure the user interface and experience meet users' expectations and goals.",
      "The analyze step — to conclude his users' wants and needs for the app."
    ],
    a: 2,
    expl: "In the UCD process, after the research/analyze step (understanding users), the next step is the Design step — creating prototypes to ensure the UI/UX meets users' expectations. The evaluate step comes after designing."
  },
  {
    cat: "UCD Process",
    q: "What are the four main steps of the User-Centered Design (UCD) process in order?",
    opts: [
      "Design → Research → Test → Implement",
      "Understand → Design → Evaluate → Implement",
      "Research → Analyze → Design → Test",
      "Empathize → Define → Ideate → Prototype"
    ],
    a: 1,
    expl: "The IBM UCD process follows four key stages: Understand (research users) → Design (create prototypes) → Evaluate (test with users) → Implement (build the product). This cycle repeats iteratively."
  },
  {
    cat: "UCD Process",
    q: "Why is the UCD process described as iterative?",
    opts: [
      "Because each step takes a very long time to complete",
      "Because it allows designers to continuously gather feedback and improve the product in repeated cycles",
      "Because it is performed by multiple teams simultaneously",
      "Because it requires different software at each stage"
    ],
    a: 1,
    expl: "The UCD process is iterative because designers continuously cycle through its steps — gathering user feedback, refining the design, and improving the product — until it truly meets user needs."
  },
  {
    cat: "UCD Process",
    q: "In the UCD process, during which step do UX designers work with users to try out the design and assess how well it meets their needs?",
    opts: [
      "The understand step",
      "The design step",
      "The evaluate step",
      "The implement step"
    ],
    a: 2,
    expl: "The evaluate step is when designers work directly with users to test the design and assess whether it effectively meets their goals and needs. This feedback then informs further design iterations."
  },
  {
    cat: "UCD Process",
    q: "Which of the following best describes Design Thinking?",
    opts: [
      "A programming methodology for building software applications",
      "A human-centered, iterative approach to problem-solving that focuses on empathy and innovation",
      "A visual design style guide for creating consistent interfaces",
      "A project management framework used by development teams"
    ],
    a: 1,
    expl: "Design Thinking is a human-centered, iterative problem-solving methodology with 5 stages: Empathize, Define, Ideate, Prototype, and Test. It prioritizes understanding users to create innovative solutions."
  },
  {
    cat: "UCD Process",
    q: "A UX designer has conducted user research and identified key pain points. What should they do next in the Design Thinking process?",
    opts: [
      "Empathize — conduct more interviews to gather additional data",
      "Define — synthesize findings to clearly articulate the core user problem",
      "Prototype — immediately build a working product based on the research",
      "Test — present findings to stakeholders for approval"
    ],
    a: 1,
    expl: "After Empathize (user research), the next Design Thinking stage is Define — where designers synthesize what they've learned to clearly articulate the core user problem they are solving."
  },

  // ══ UX RESEARCH ══
  {
    cat: "UX Research",
    q: "What is a user persona in UX design?",
    opts: [
      "A real user who participates in usability testing",
      "A fictional, archetypal character created from research data representing a segment of target users",
      "A detailed list of product features requested by the client",
      "A legal document defining user rights within an application"
    ],
    a: 1,
    expl: "A persona is a fictional character built from research data, representing a typical target user group. It helps teams empathize with users and make user-centered decisions throughout the design process."
  },
  {
    cat: "UX Research",
    q: "Which of the following is the primary purpose of a user journey map?",
    opts: [
      "To document the technical architecture of a product",
      "To visualize the steps a user takes to achieve a goal, including their emotions and pain points",
      "To define the color palette and typography used in the interface",
      "To track the number of users visiting a website"
    ],
    a: 1,
    expl: "A user journey map visualizes the complete path a user takes to accomplish a goal — capturing their actions, thoughts, and emotions at each touchpoint to identify pain points and opportunities."
  },
  {
    cat: "UX Research",
    q: "What is the main difference between qualitative and quantitative UX research?",
    opts: [
      "Qualitative research uses large sample sizes; quantitative research uses small ones",
      "Qualitative research explores the 'why' behind behaviors; quantitative research measures 'how many' or 'how much'",
      "Quantitative research is conducted in-person; qualitative is online only",
      "There is no meaningful difference between the two"
    ],
    a: 1,
    expl: "Qualitative research (interviews, observations) explores the 'why' and 'how' behind user behaviors. Quantitative research (surveys, analytics) measures numerical data to answer 'how many' or 'how much.'"
  },
  {
    cat: "UX Research",
    q: "A UX designer wants to observe users completing real tasks in their everyday environment without interrupting them. Which research method should they use?",
    opts: [
      "Online survey",
      "Focus group",
      "Contextual inquiry (shadowing)",
      "A/B testing"
    ],
    a: 2,
    expl: "Contextual inquiry (or shadowing) involves observing users in their natural environment while they go about their tasks. This reveals real behaviors and workarounds that interviews and surveys can't capture."
  },
  {
    cat: "UX Research",
    q: "What does an empathy map help UX designers understand?",
    opts: [
      "The color preferences of target users",
      "What users say, think, feel, and do — to develop deeper empathy for their experience",
      "The technical specifications of a product's back-end",
      "How to animate transitions between screens"
    ],
    a: 1,
    expl: "An empathy map is a tool that captures what users say, think, feel, and do. It helps designers build genuine empathy and gain a holistic understanding of the user's perspective and experience."
  },
  {
    cat: "UX Research",
    q: "Which of the following statements about user stories is correct?",
    opts: [
      "User stories are detailed technical specifications written for developers",
      "A user story is a short description of a feature from the perspective of the user, defining what they want and why",
      "User stories are only used in the evaluate phase of the UCD process",
      "User stories replace the need for user personas"
    ],
    a: 1,
    expl: "A user story is a short, simple description of a feature written from the user's perspective: 'As a [user], I want to [action] so that [goal].' It keeps design decisions focused on user needs."
  },
  {
    cat: "UX Research",
    q: "How many users does Jakob Nielsen recommend for a qualitative usability test to be effective?",
    opts: ["1", "5", "20", "100"],
    a: 1,
    expl: "Nielsen's research shows that testing with 5 users uncovers approximately 85% of usability problems. Testing more users yields diminishing returns, making 5 the optimal number for cost-effective qualitative testing."
  },
  {
    cat: "UX Research",
    q: "What is the purpose of an affinity diagram in UX research?",
    opts: [
      "To create a visual sitemap of a product",
      "To group large amounts of research data into themes and patterns to uncover insights",
      "To test the visual hierarchy of a design",
      "To document API endpoints for developers"
    ],
    a: 1,
    expl: "An affinity diagram (or affinity map) is used to organize large amounts of qualitative research data into meaningful groups and themes, helping teams identify patterns and key insights."
  },

  // ══ WIREFRAMES & IA ══
  {
    cat: "Wireframes & IA",
    q: "What is Information Architecture (IA) in UX design?",
    opts: [
      "The technical structure of a database behind a product",
      "The practice of organizing, structuring, and labeling content so users can find information easily",
      "The selection of fonts and colors for a digital product",
      "A diagram showing the development team's workflow"
    ],
    a: 1,
    expl: "Information Architecture (IA) is about organizing and structuring content in a logical, intuitive way so that users can navigate and find information easily. It typically includes sitemaps, taxonomies, and navigation design."
  },
  {
    cat: "Wireframes & IA",
    q: "What is the difference between a sitemap and a wireframe?",
    opts: [
      "A sitemap shows the visual layout of one page; a wireframe shows the full website structure",
      "A sitemap shows the hierarchical structure and all pages of a site; a wireframe shows the layout and content of a specific screen",
      "They are the same thing, just used at different stages",
      "A wireframe is used for mobile only; a sitemap is for desktop only"
    ],
    a: 1,
    expl: "A sitemap is a diagram of the full site structure — all pages and their relationships. A wireframe is a schematic of a specific screen, showing layout, content placement, and functionality without final visual styling."
  },
  {
    cat: "Wireframes & IA",
    q: "What is a low-fidelity wireframe?",
    opts: [
      "A fully designed, pixel-perfect mockup ready for development",
      "A rough, simplified sketch of a screen's structure, used to explore layout ideas quickly",
      "An animated interactive prototype with real data",
      "A final design file exported from Figma"
    ],
    a: 1,
    expl: "A low-fidelity wireframe is a simple, rough sketch — often on paper or in a basic tool — that outlines the structure and layout of a screen. It focuses on functionality and placement rather than visual design."
  },
  {
    cat: "Wireframes & IA",
    q: "Which of the following best describes a high-fidelity wireframe?",
    opts: [
      "A paper sketch with basic shapes representing UI elements",
      "A detailed, polished design that closely resembles the final product, including real content and UI components",
      "A verbal description of how the interface should look",
      "A database schema defining how content is stored"
    ],
    a: 1,
    expl: "A high-fidelity wireframe is a detailed, realistic representation of the final product — with accurate layouts, real or realistic content, and defined UI components. It bridges the gap between lo-fi sketches and the finished design."
  },
  {
    cat: "Wireframes & IA",
    q: "What is card sorting used for in UX design?",
    opts: [
      "Creating visual style guides for a product",
      "Understanding how users naturally categorize and group information to inform navigation design",
      "Testing the performance speed of a web page",
      "Prioritizing bugs found during usability testing"
    ],
    a: 1,
    expl: "Card sorting is a research technique where users organize content cards into groups that make sense to them. It reveals users' mental models and informs the creation of intuitive information architecture."
  },
  {
    cat: "Wireframes & IA",
    q: "What does a user flow diagram represent?",
    opts: [
      "The financial flow of a project's budget",
      "The sequence of steps a user takes to complete a specific task within a product",
      "The organizational chart of a design team",
      "A map of a website's server infrastructure"
    ],
    a: 1,
    expl: "A user flow is a visual diagram showing the path a user follows to complete a specific task — from entry point to successful completion. It helps designers identify friction points and design smooth task completion."
  },
  {
    cat: "Wireframes & IA",
    q: "In UX design, what is microcopy?",
    opts: [
      "Very small text used in footnotes",
      "Short, purposeful UI text such as button labels, error messages, tooltips, and form hints that guide users",
      "Code comments written by developers",
      "A compressed image format used for icons"
    ],
    a: 1,
    expl: "Microcopy refers to the small but powerful pieces of text found in a UI — button labels, error messages, placeholders, tooltips, and confirmation text. Good microcopy guides users and reduces confusion."
  },

  // ══ USABILITY & TESTING ══
  {
    cat: "Usability & Testing",
    q: "What is the primary goal of usability testing?",
    opts: [
      "To evaluate the visual design of a product with the client",
      "To identify usability problems by observing real users attempting to complete tasks with a product",
      "To check the code for bugs before launch",
      "To compare competitor products in the same market"
    ],
    a: 1,
    expl: "Usability testing involves observing real users as they complete tasks with a product, to identify pain points, confusion, and usability problems. The goal is to improve the design based on real user behavior."
  },
  {
    cat: "Usability & Testing",
    q: "What is a prototype in UX design?",
    opts: [
      "The final, fully developed version of a product ready for launch",
      "A simulation of a product used to test and validate design decisions before development",
      "A document listing all product requirements",
      "A collection of user research findings"
    ],
    a: 1,
    expl: "A prototype is a simulation of a product — ranging from simple paper mockups to interactive digital versions — used to test ideas, gather user feedback, and validate design decisions before investing in full development."
  },
  {
    cat: "Usability & Testing",
    q: "What does the 'think-aloud protocol' involve during usability testing?",
    opts: [
      "Asking users to complete a survey after using the product",
      "Asking users to verbalize their thoughts and reactions out loud as they use the product",
      "Recording all user clicks and mouse movements automatically",
      "Having two users discuss the product together"
    ],
    a: 1,
    expl: "In the think-aloud protocol, users verbalize everything they think, see, and feel as they navigate a product. This gives designers direct insight into users' reasoning, confusion, and decision-making in real time."
  },
  {
    cat: "Usability & Testing",
    q: "A UX designer receives usability test results showing that users are confused by the navigation. What should they do next?",
    opts: [
      "Launch the product anyway and fix issues after release",
      "Ignore the feedback if the majority of users completed the task successfully",
      "Go back to the design phase, revise the navigation, and conduct another round of testing",
      "Replace the navigation with a completely new design system without further testing"
    ],
    a: 2,
    expl: "The UCD process is iterative. When testing reveals usability issues, designers should return to the design phase to address them, then test again. This cycle continues until the product meets user needs."
  },
  {
    cat: "Usability & Testing",
    q: "Which of the following is a key benefit of conducting usability testing early in the design process?",
    opts: [
      "It eliminates the need for any further design changes",
      "It is cheaper and easier to fix problems on prototypes than on a fully developed product",
      "It guarantees the product will be profitable after launch",
      "It allows developers to skip the coding phase"
    ],
    a: 1,
    expl: "Testing early — on wireframes or prototypes — is significantly cheaper and faster than fixing problems after a product is built. Early testing lets teams course-correct before development investment is made."
  },
  {
    cat: "Usability & Testing",
    q: "What is an A/B test in UX?",
    opts: [
      "Testing a product with users A (beginners) vs users B (experts)",
      "Comparing two design versions with different user groups to determine which performs better against a defined goal",
      "Testing a product on iOS (A) and Android (B) simultaneously",
      "A technique for testing color blindness accessibility"
    ],
    a: 1,
    expl: "An A/B test shows two different versions of a design to separate user groups and measures which version better achieves a goal (e.g., higher conversion, fewer errors). It's a data-driven way to validate design decisions."
  },
  {
    cat: "Usability & Testing",
    q: "In UX, what does 'accessibility' mean?",
    opts: [
      "Making a product available in multiple languages",
      "Designing products so they can be used by people with a wide range of abilities, including those with disabilities",
      "Ensuring a product loads quickly on all devices",
      "Making the product affordable for all income levels"
    ],
    a: 1,
    expl: "Accessibility in UX means designing products and digital experiences that can be used by everyone, including people with visual, auditory, motor, or cognitive disabilities. It is guided by standards like WCAG."
  },
  {
    cat: "Usability & Testing",
    q: "Which UX deliverable documents the recommended changes to a product after a usability evaluation, including findings and prioritized improvements?",
    opts: [
      "A user persona",
      "A usability report",
      "A style guide",
      "A user flow"
    ],
    a: 1,
    expl: "A usability report documents the findings from usability testing — observed issues, severity ratings, and prioritized recommendations for improvement. It is a key deliverable shared with the product team after evaluation."
  }
];

let questions = [...ALL_QUESTIONS];
let current = 0, score = 0, wrongCount = 0, answered = false;
let selectedMulti = [];

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getCatColor(cat) { return CATEGORIES[cat] || '#f0e040'; }

function buildCategoryBar() {
  const bar = document.getElementById('categoriesBar');
  bar.innerHTML = '';
  Object.keys(CATEGORIES).forEach(cat => {
    const p = document.createElement('div');
    p.className = 'cat-pill';
    p.textContent = cat;
    p.style.color = getCatColor(cat);
    p.style.borderColor = getCatColor(cat) + '40';
    p.style.background = getCatColor(cat) + '10';
    bar.appendChild(p);
  });
}

function updateCategoryBar() {
  const pills = document.querySelectorAll('.cat-pill');
  const currentCat = questions[current].cat;
  pills.forEach(p => {
    if (p.textContent === currentCat) {
      p.style.background = getCatColor(currentCat);
      p.style.color = '#000';
      p.style.borderColor = getCatColor(currentCat);
    } else {
      p.style.background = getCatColor(p.textContent) + '10';
      p.style.color = getCatColor(p.textContent);
      p.style.borderColor = getCatColor(p.textContent) + '40';
    }
  });
}

function loadQuestion() {
  if (current >= questions.length) { showResults(); return; }
  answered = false;
  selectedMulti = [];
  const q = questions[current];

  // shuffle options order and keep mapping
  q.currentOrder = shuffle([...Array(q.opts.length).keys()]);

  const color = getCatColor(q.cat);

  document.getElementById('quizCard').style.display = 'block';
  document.getElementById('resultsCard').classList.remove('show');
  document.getElementById('questionNumber').textContent = `Q${current + 1} / ${questions.length}`;

  const catEl = document.getElementById('questionCategory');
  catEl.textContent = q.cat;
  catEl.style.color = color; catEl.style.borderColor = color + '60'; catEl.style.background = color + '15';

  const multiNote = document.getElementById('multiNote');
  multiNote.style.display = q.multi ? 'inline-block' : 'none';

  document.getElementById('questionText').textContent = q.q;

  const labels = ['A','B','C','D'];
  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';

  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    const origIdx = q.currentOrder[i];
    btn.innerHTML = `<span class="option-label">${labels[i]}</span><span class="option-text">${q.opts[origIdx]}</span>`;
    if (q.multi) {
      btn.onclick = () => toggleMulti(i, btn);
    } else {
      btn.onclick = () => selectAnswer(i, btn);
    }
    container.appendChild(btn);
  });

  document.getElementById('submitMultiBtn').className = q.multi ? 'submit-multi-btn' : 'submit-multi-btn';
  document.getElementById('submitMultiBtn').style.display = 'none';
  document.getElementById('feedback').className = 'feedback';
  document.getElementById('nextBtn').className = 'next-btn';
  updateProgress(); updateCategoryBar();

  const card = document.getElementById('quizCard');
  card.style.animation = 'none'; card.offsetHeight; card.style.animation = 'slideIn 0.4s cubic-bezier(0.4,0,0.2,1)';
}

function toggleMulti(idx, btn) {
  if (answered) return;
  if (selectedMulti.includes(idx)) {
    selectedMulti = selectedMulti.filter(i => i !== idx);
    btn.classList.remove('selected-multi');
  } else if (selectedMulti.length < 2) {
    selectedMulti.push(idx);
    btn.classList.add('selected-multi');
  }
  const submitBtn = document.getElementById('submitMultiBtn');
  if (selectedMulti.length === 2) {
    submitBtn.style.display = 'block';
  } else {
    submitBtn.style.display = 'none';
  }
}

function submitMulti() {
  if (answered || selectedMulti.length !== 2) return;
  answered = true;
  const q = questions[current];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  document.getElementById('submitMultiBtn').style.display = 'none';

  const selectedOrig = selectedMulti.map(i => q.currentOrder[i]);
  const correct = q.a.sort().toString() === selectedOrig.sort().toString();
  if (correct) {
    score++;
    selectedMulti.forEach(idx => btns[idx].className = 'option-btn correct');
  } else {
    wrongCount++;
    selectedMulti.forEach(idx => btns[idx].className = 'option-btn wrong');
    q.a.forEach(origIdx => {
      const btnIdx = q.currentOrder.indexOf(origIdx);
      if (!selectedMulti.includes(btnIdx)) btns[btnIdx].classList.add('revealed-correct');
    });
  }
  showFeedback(correct, q.expl);
}

function selectAnswer(idx, btn) {
  if (answered) return;
  answered = true;
  const q = questions[current];
  const orig = q.currentOrder[idx];
  const btns = document.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);
  const isCorrect = orig === q.a;
  if (isCorrect) { btn.classList.add('correct'); score++; }
  else { btn.classList.add('wrong'); wrongCount++; const correctBtnIdx = q.currentOrder.indexOf(q.a); if (correctBtnIdx !== -1) btns[correctBtnIdx].classList.add('revealed-correct'); }
  showFeedback(isCorrect, q.expl);
}

function showFeedback(isCorrect, expl) {
  const fb = document.getElementById('feedback');
  const fbTitle = document.getElementById('feedbackTitle');
  if (isCorrect) {
    fb.className = 'feedback correct-fb show';
    fbTitle.className = 'feedback-title ok';
    fbTitle.innerHTML = '✓ &nbsp;Correct!';
  } else {
    fb.className = 'feedback wrong-fb show';
    fbTitle.className = 'feedback-title ko';
    fbTitle.innerHTML = '✗ &nbsp;Incorrect';
  }
  document.getElementById('feedbackText').textContent = expl;
  document.getElementById('nextBtn').className = 'next-btn show';
  document.getElementById('scoreBadge').textContent = `Score: ${score}`;
}

function updateProgress() {
  document.getElementById('progressFill').style.width = (current / questions.length * 100) + '%';
  document.getElementById('progressLabel').textContent = `Question ${current + 1} / ${questions.length}`;
}

function nextQuestion() { current++; loadQuestion(); }

function showResults() {
  document.getElementById('quizCard').style.display = 'none';
  document.getElementById('categoriesBar').style.display = 'none';
  document.getElementById('resultsCard').classList.add('show');
  const pct = Math.round(score / questions.length * 100);
  document.getElementById('resultScore').textContent = score;
  document.getElementById('statCorrect').textContent = score;
  document.getElementById('statWrong').textContent = wrongCount;
  document.getElementById('statPct').textContent = pct + '%';
  let msg, sub;
  if (pct >= 90) { msg = "Outstanding! IBM-ready."; sub = "Excellent mastery of UX Design Fundamentals. You're ready to ace the IBM SkillsBuild certification!"; }
  else if (pct >= 75) { msg = "Great work! Almost there."; sub = "Strong understanding overall. Review the questions you missed and you'll be certification-ready."; }
  else if (pct >= 55) { msg = "Good progress. Keep practicing."; sub = "You have a solid base. Focus on the modules where you struggled and retry the quiz."; }
  else { msg = "Keep studying the material."; sub = "Review the IBM SkillsBuild course content for each module and retry. You've got this!"; }
  document.getElementById('resultMessage').textContent = msg;
  document.getElementById('resultSub').textContent = sub;
  document.getElementById('progressFill').style.width = '100%';
  document.getElementById('progressLabel').textContent = 'Completed!';
}

function restart() {
  current = 0; score = 0; wrongCount = 0;
  document.getElementById('categoriesBar').style.display = 'flex';
  document.getElementById('scoreBadge').textContent = 'Score: 0';
  loadQuestion();
}

function restartShuffle() { questions = shuffle([...ALL_QUESTIONS]); restart(); }

buildCategoryBar();
loadQuestion();
