// app.js - The Dynamic Engine

document.addEventListener("DOMContentLoaded", () => {
    initApp();
});

function initApp() {
    renderMainTabs();
    renderAllModules();
    
    // Set the first module as active by default
    if(reviewerData.length > 0) {
        openModule(reviewerData[0].id);
    }
}

function renderMainTabs() {
    const container = document.getElementById('main-tabs-container');
    reviewerData.forEach(mod => {
        const btn = document.createElement('button');
        btn.className = 'tab-link';
        btn.id = `tab-btn-${mod.id}`;
        btn.innerText = mod.title;
        btn.onclick = () => openModule(mod.id);
        container.appendChild(btn);
    });
}

function renderAllModules() {
    const appContainer = document.getElementById('app-container');
    
    reviewerData.forEach(mod => {
        // Create Module Wrapper
        const section = document.createElement('section');
        section.id = mod.id;
        section.className = 'module-content';
        
        // Create Sub-tabs
        section.innerHTML = `
            <nav class="sub-tabs">
                <button class="sub-tab-link active" onclick="openSection('${mod.id}', 'proper')">Reviewer Proper</button>
                <button class="sub-tab-link" onclick="openSection('${mod.id}', 'glossary')">Glossary</button>
                <button class="sub-tab-link" onclick="openSection('${mod.id}', 'flashcards')">Flashcards</button>
                <button class="sub-tab-link" onclick="openSection('${mod.id}', 'quiz')">Assessment</button>
            </nav>
        `;

        // Render Proper
        const properDiv = document.createElement('div');
        properDiv.id = `${mod.id}-proper`;
        properDiv.className = 'section-content active';
        properDiv.innerHTML = mod.proper;
        section.appendChild(properDiv);

        // Render Glossary
        const glossaryDiv = document.createElement('div');
        glossaryDiv.id = `${mod.id}-glossary`;
        glossaryDiv.className = 'section-content';
        let glossaryHTML = '<h2>Glossary</h2><dl class="glossary-list">';
        mod.glossary.forEach(g => {
            glossaryHTML += `<dt>${g.term}</dt><dd>${g.def}</dd>`;
        });
        glossaryHTML += '</dl>';
        glossaryDiv.innerHTML = glossaryHTML;
        section.appendChild(glossaryDiv);

        // Render Flashcards
        const flashcardsDiv = document.createElement('div');
        flashcardsDiv.id = `${mod.id}-flashcards`;
        flashcardsDiv.className = 'section-content';
        let fcHTML = '<h2>Flashcards</h2><div class="flashcard-container">';
        mod.flashcards.forEach(fc => {
            fcHTML += `
                <div class="flashcard" onclick="this.classList.toggle('flipped')">
                    <div class="card-front">${fc.front}</div>
                    <div class="card-back">${fc.back}</div>
                </div>`;
        });
        fcHTML += '</div>';
        flashcardsDiv.innerHTML = fcHTML;
        section.appendChild(flashcardsDiv);

        // Render Quiz
        const quizDiv = document.createElement('div');
        quizDiv.id = `${mod.id}-quiz`;
        quizDiv.className = 'section-content';
        let quizHTML = `<h2>Real-Time Assessment</h2><form id="form-${mod.id}">`;
        mod.quiz.forEach((q, index) => {
            quizHTML += `<div class="question"><p>${index + 1}. ${q.question}</p>`;
            for (const [key, value] of Object.entries(q.options)) {
                quizHTML += `<label><input type="radio" name="q${index}" value="${key}"> ${value}</label>`;
            }
            quizHTML += `</div>`;
        });
        quizHTML += `<button type="button" class="btn-submit" onclick="evaluateQuiz('${mod.id}')">Submit Answers</button>
                     <div class="quiz-result" id="result-${mod.id}"></div></form>`;
        quizDiv.innerHTML = quizHTML;
        section.appendChild(quizDiv);

        appContainer.appendChild(section);
    });
}

// --- Interaction Logic ---

function openModule(moduleId) {
    document.querySelectorAll('.module-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-link').forEach(el => el.classList.remove('active'));
    
    document.getElementById(moduleId).classList.add('active');
    document.getElementById(`tab-btn-${moduleId}`).classList.add('active');
    
    // Reset to "Reviewer Proper" sub-tab when switching modules
    openSection(moduleId, 'proper');
}

function openSection(moduleId, sectionType) {
    const moduleEl = document.getElementById(moduleId);
    moduleEl.querySelectorAll('.section-content').forEach(el => el.classList.remove('active'));
    moduleEl.querySelectorAll('.sub-tab-link').forEach(el => el.classList.remove('active'));
    
    document.getElementById(`${moduleId}-${sectionType}`).classList.add('active');
    
    // Find the button that was clicked to make it active
    const buttons = moduleEl.querySelectorAll('.sub-tab-link');
    if(sectionType === 'proper') buttons[0].classList.add('active');
    if(sectionType === 'glossary') buttons[1].classList.add('active');
    if(sectionType === 'flashcards') buttons[2].classList.add('active');
    if(sectionType === 'quiz') buttons[3].classList.add('active');
}

function evaluateQuiz(moduleId) {
    const modData = reviewerData.find(m => m.id === moduleId);
    const form = document.getElementById(`form-${moduleId}`);
    const resultDiv = document.getElementById(`result-${moduleId}`);
    
    let score = 0;
    let total = modData.quiz.length;

    modData.quiz.forEach((q, index) => {
        const selected = form.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) {
            score++;
        }
    });

    const percentage = (score / total) * 100;
    if (percentage === 100) {
        resultDiv.innerHTML = `<span class="correct" style="color:#10b981;">Excellent! You scored ${score}/${total} (${percentage}%).</span>`;
    } else {
        resultDiv.innerHTML = `<span class="incorrect" style="color:#ef4444;">You scored ${score}/${total}. Review the materials and try again!</span>`;
    }
}