// ---------- ПЕРЕВОДЫ ----------
const translations = {
    ru: {
        login: "Вход", register: "Регистрация", my_submissions: "Мои заявки", new_submission: "Новая статья",
        submit_article: "Подать статью", submit_btn: "Отправить", admin_panel: "Админ панель",
        home_title: "Главная страница", about_title: "О журнале", edboard_title: "Редакционная коллегия",
        authors_title: "Для авторов", current_full_title: "Текущий выпуск", archive_title: "Архив",
        announcements_full: "Объявления", search_title: "Поиск", contacts_title: "Контакты",
        mission_title: "Миссия", scope_title: "Охват тем", policy_title: "Политика", review_title: "Рецензирование",
        ethics_title: "Этика", indexing_title: "Индексация", metrics_title: "Метрики",
        current_issue_label: "Текущий выпуск", announcements_label: "Объявления",
        journal_desc: "ARTCT — научный журнал по искусству, культуре и технологиям. Публикуем оригинальные исследования с 2025 года.",
        hindex: "h-index: ~12", geo_authors: "География: Россия, США, Германия", time_public: "Срок публикации: 2-3 месяца",
        mission_text: "Продвижение исследований в искусстве и технологиях.",
        scope_text: "История искусства, цифровые технологии, медиаискусство, AI.",
        policy_text: "Open Access, CC BY 4.0", review_text: "Двойное слепое рецензирование, 14-30 дней",
        ethics_text: "Стандарты COPE", indexing_text: "Scopus, RSCI, DOAJ (цель)",
        guide_text: "Объём 5000-8000 слов, APA 7", download_template: "Скачать шаблон DOCX",
        submission_process: "Подача через OJS", apc: "Бесплатно", checklist: "Оригинальность, антиплагиат",
        address: "Москва, ул. Ленина, 1", phone: "+7 (495) 123-45-67", footer_license: "CC BY 4.0"
    },
    en: {
        login: "Login", register: "Sign Up", my_submissions: "My Submissions", new_submission: "New Submission",
        submit_article: "Submit Article", submit_btn: "Submit", admin_panel: "Admin Panel",
        home_title: "Home", about_title: "About", edboard_title: "Editorial Board",
        authors_title: "For Authors", current_full_title: "Current Issue", archive_title: "Archive",
        announcements_full: "Announcements", search_title: "Search", contacts_title: "Contacts",
        mission_title: "Mission", scope_title: "Scope", policy_title: "Policy", review_title: "Review",
        ethics_title: "Ethics", indexing_title: "Indexing", metrics_title: "Metrics",
        current_issue_label: "Current Issue", announcements_label: "Announcements",
        journal_desc: "ARTCT — scientific journal on art, culture and technology. Publishing since 2025.",
        hindex: "h-index: ~12", geo_authors: "Geography: Russia, USA, Germany", time_public: "Time to publication: 2-3 months",
        mission_text: "Advancing research in art and technology.",
        scope_text: "Art history, digital culture, media art, AI.",
        policy_text: "Open Access, CC BY 4.0", review_text: "Double-blind peer review, 14-30 days",
        ethics_text: "COPE guidelines", indexing_text: "Scopus, RSCI, DOAJ (target)",
        guide_text: "5000-8000 words, APA 7", download_template: "Download DOCX template",
        submission_process: "Submit via OJS", apc: "Free", checklist: "Originality, no plagiarism",
        address: "Moscow, Lenina St., 1", phone: "+7 (495) 123-45-67", footer_license: "CC BY 4.0"
    }
};

// ----- ДАННЫЕ -----
let currentUser = null;
let articles = [];
let submissions = [];
let nextArticleId = 100;
let currentLang = 'ru';

// Предустановленные статьи с путями к реальным PDF-файлам (в папке uploads/articles/)
const defaultArticles = [
    { id: 1, title_ru: "Нейросети в современном искусстве", title_en: "Neural Networks in Contemporary Art", authors: "Петров А.А., Smith J.", abstract_ru: "Исследование использования GAN в генеративном искусстве.", abstract_en: "Study of GAN usage in generative art.", keywords: "AI, art, GAN", doi: "10.1234/artct.2025.01", vol: "1", no: "1", published: true, pdfPath: "uploads/articles/article_1.pdf" },
    { id: 2, title_ru: "Цифровые музеи: иммерсивные технологии", title_en: "Digital Museums: Immersive Technologies", authors: "Иванова Е.В., Müller K.", abstract_ru: "Анализ VR/AR в музейной экспозиции.", abstract_en: "Analysis of VR/AR in museum exhibits.", keywords: "VR, AR, museum", doi: "10.1234/artct.2025.02", vol: "1", no: "1", published: true, pdfPath: "uploads/articles/article_2.pdf" },
    { id: 3, title_ru: "Культурные коды в видеоиграх", title_en: "Cultural Codes in Video Games", authors: "Сидоров Д.М., Lee S.", abstract_ru: "Семиотический анализ игровых нарративов.", abstract_en: "Semiotic analysis of game narratives.", keywords: "games, culture", doi: "10.1234/artct.2025.03", vol: "1", no: "1", published: true, pdfPath: "uploads/articles/article_3.pdf" }
];

const editorialBoard = [
    { name_ru: "Иванов И.И.", name_en: "Ivanov I.I.", role_ru: "Главный редактор", role_en: "Editor-in-Chief", aff: "МГУ" },
    { name_ru: "Петрова А.С.", name_en: "Petrova A.S.", role_ru: "Зам. главного редактора", role_en: "Deputy Editor", aff: "СПбГУ" },
    { name_ru: "Johnson M.", name_en: "Johnson M.", role_ru: "Член редколлегии", role_en: "Board Member", aff: "MIT" }
];

const defaultAnnouncements = [
    { title_ru: "Прием статей на 1/2026", title_en: "Call for papers 1/2026", date: "15.03.2025", text_ru: "Дедлайн 30.06.2025", text_en: "Deadline June 30, 2025" }
];

// ----- СОХРАНЕНИЕ/ЗАГРУЗКА -----
function saveData() {
    localStorage.setItem('artct_articles', JSON.stringify(articles));
    localStorage.setItem('artct_submissions', JSON.stringify(submissions));
    localStorage.setItem('artct_nextArticleId', nextArticleId);
}
function loadData() {
    const storedArticles = localStorage.getItem('artct_articles');
    if (storedArticles) {
        articles = JSON.parse(storedArticles);
    } else {
        articles = JSON.parse(JSON.stringify(defaultArticles));
    }
    const storedSubmissions = localStorage.getItem('artct_submissions');
    submissions = storedSubmissions ? JSON.parse(storedSubmissions) : [];
    const storedId = localStorage.getItem('artct_nextArticleId');
    nextArticleId = storedId ? parseInt(storedId) : Math.max(...articles.map(a=>a.id), 100) + 1;
}

// Функция сброса статей до заводских (для администратора)
window.resetArticlesToDefault = function() {
    if (currentUser && currentUser.role === 'admin') {
        articles = JSON.parse(JSON.stringify(defaultArticles));
        saveData();
        renderAllArticlesSections(currentLang);
        alert('Статьи сброшены до стандартных (PDF из папки uploads/articles/)');
    } else {
        alert('Только для администратора');
    }
};

// Скачивание PDF: если передан путь (строка без data:), открываем в новой вкладке, иначе обрабатываем base64
function downloadPDF(pdfDataOrPath, filename) {
    if (!pdfDataOrPath) {
        alert('Файл не найден');
        return;
    }
    if (pdfDataOrPath.startsWith('data:') || pdfDataOrPath.startsWith('blob:')) {
        const link = document.createElement('a');
        link.href = pdfDataOrPath;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } else {
        window.open(pdfDataOrPath, '_blank');
    }
}

function downloadTemplate() {
    const blob = new Blob(["<html><body><h1>ARTCT Template</h1><p>5000-8000 words, APA 7</p></body></html>"], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'artct_template.docx';
    a.click();
    URL.revokeObjectURL(url);
}

// ----- АВТОРИЗАЦИЯ -----
function registerUser(userData) {
    let users = JSON.parse(localStorage.getItem('artct_users') || '[]');
    if (users.find(u => u.username === userData.username)) return false;
    users.push(userData);
    localStorage.setItem('artct_users', JSON.stringify(users));
    return true;
}
function loginUser(username, password) {
    if (username === 'admin' && password === 'admin123') {
        currentUser = { username: 'admin', role: 'admin' };
        return true;
    }
    let users = JSON.parse(localStorage.getItem('artct_users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        currentUser = { ...user, role: 'user' };
        return true;
    }
    return false;
}
function logout() {
    currentUser = null;
    updateUIForAuth();
}

// ----- ЗАЯВКИ -----
function createSubmission(data, pdfBase64, username) {
    const newSubmission = {
        id: Date.now(), username, status: 'pending',
        title_ru: data.title_ru, title_en: data.title_en, authors: data.authors,
        abstract_ru: data.abstract_ru, abstract_en: data.abstract_en, keywords: data.keywords,
        pdfBase64: pdfBase64,
        createdAt: new Date().toISOString()
    };
    submissions.push(newSubmission);
    saveData();
    return newSubmission;
}
function acceptSubmission(id) {
    const sub = submissions.find(s => s.id == id);
    if (!sub || sub.status !== 'pending') return false;
    sub.status = 'accepted';
    const newArticle = {
        id: nextArticleId++,
        title_ru: sub.title_ru, title_en: sub.title_en, authors: sub.authors,
        abstract_ru: sub.abstract_ru, abstract_en: sub.abstract_en, keywords: sub.keywords,
        doi: `10.1234/artct.${new Date().getFullYear()}.${nextArticleId}`,
        vol: "1", no: "1", published: true,
        pdfBase64: sub.pdfBase64
    };
    articles.push(newArticle);
    saveData();
    renderAllArticlesSections(currentLang);
    return true;
}
function rejectSubmission(id) {
    const sub = submissions.find(s => s.id == id);
    if (sub && sub.status === 'pending') { sub.status = 'rejected'; saveData(); return true; }
    return false;
}
function getUserSubmissions(username) {
    return submissions.filter(s => s.username === username);
}

// ----- ОТРИСОВКА СТАТЕЙ -----
function renderArticles(containerId, lang, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;
    let list = articles.filter(a => a.published);
    if (limit) list = list.slice(0, limit);
    container.innerHTML = list.map(a => {
        const pdfSource = a.pdfPath ? a.pdfPath : (a.pdfBase64 ? a.pdfBase64 : null);
        const filename = `${(lang === 'ru' ? a.title_ru : a.title_en).replace(/[^a-z0-9]/gi, '_')}.pdf`;
        return `
            <div class="article-card">
                <h4>${lang === 'ru' ? a.title_ru : a.title_en}</h4>
                <div>${a.authors} | DOI: ${a.doi}</div>
                <div><strong>Keywords:</strong> ${a.keywords}</div>
                <button class="btn-pdf" data-pdf="${pdfSource || ''}" data-filename="${filename}"><i class="fas fa-file-pdf"></i> PDF</button>
            </div>
        `;
    }).join('');
    container.querySelectorAll('.btn-pdf').forEach(btn => {
        btn.onclick = () => {
            const pdf = btn.getAttribute('data-pdf');
            const filename = btn.getAttribute('data-filename');
            if (pdf) downloadPDF(pdf, filename);
            else alert('PDF файл отсутствует');
        };
    });
}

function renderAllArticlesSections(lang) {
    renderArticles('preview-articles', lang, 1);
    renderArticles('current-articles', lang);
    const archiveDiv = document.getElementById('archive-content');
    if (archiveDiv) {
        archiveDiv.innerHTML = '<p>Архив выпусков:</p><div class="articles-list"></div>';
        const listDiv = archiveDiv.querySelector('.articles-list');
        listDiv.innerHTML = articles.filter(a=>a.published).map(a => {
            const pdfSource = a.pdfPath ? a.pdfPath : (a.pdfBase64 ? a.pdfBase64 : null);
            const filename = `${(lang === 'ru' ? a.title_ru : a.title_en).replace(/[^a-z0-9]/gi, '_')}.pdf`;
            return `
                <div class="article-card">
                    <h4>${lang === 'ru' ? a.title_ru : a.title_en}</h4>
                    <div>${a.authors} | Vol.${a.vol} No.${a.no}</div>
                    <button class="btn-pdf" data-pdf="${pdfSource || ''}" data-filename="${filename}">PDF</button>
                </div>
            `;
        }).join('');
        listDiv.querySelectorAll('.btn-pdf').forEach(btn => {
            btn.onclick = () => {
                const pdf = btn.getAttribute('data-pdf');
                const filename = btn.getAttribute('data-filename');
                if (pdf) downloadPDF(pdf, filename);
                else alert('PDF файл отсутствует');
            };
        });
    }
}

function renderEditorial(lang) {
    const container = document.getElementById('editorial-list');
    if (container) {
        container.innerHTML = editorialBoard.map(m => `
            <div class="team-card"><h4>${lang === 'ru' ? m.name_ru : m.name_en}</h4>
            <div><strong>${lang === 'ru' ? m.role_ru : m.role_en}</strong></div><div>${m.aff}</div></div>
        `).join('');
    }
}
function renderAnnouncements(lang) {
    const container = document.getElementById('announcements-list');
    if (container) {
        container.innerHTML = defaultAnnouncements.map(a => `
            <div><h4>${lang === 'ru' ? a.title_ru : a.title_en} (${a.date})</h4><p>${lang === 'ru' ? a.text_ru : a.text_en}</p></div>
        `).join('');
    }
    const preview = document.getElementById('preview-announcements');
    if (preview) preview.innerHTML = defaultAnnouncements.map(a => `<div>📢 ${lang === 'ru' ? a.title_ru : a.title_en}</div>`).join('');
}

// ----- ПОИСК -----
function setupSearch() {
    const btn = document.getElementById('searchBtn');
    const input = document.getElementById('searchInput');
    const resultsDiv = document.getElementById('searchResults');
    if (!btn || !input) return;
    const search = () => {
        const query = input.value.toLowerCase();
        const filtered = articles.filter(a => {
            const title = currentLang === 'ru' ? a.title_ru.toLowerCase() : a.title_en.toLowerCase();
            return title.includes(query) || a.authors.toLowerCase().includes(query) || a.keywords.toLowerCase().includes(query);
        });
        resultsDiv.innerHTML = filtered.map(a => {
            const pdfSource = a.pdfPath ? a.pdfPath : (a.pdfBase64 ? a.pdfBase64 : null);
            const filename = `${(currentLang === 'ru' ? a.title_ru : a.title_en).replace(/[^a-z0-9]/gi, '_')}.pdf`;
            return `
                <div class="article-card">
                    <h4>${currentLang === 'ru' ? a.title_ru : a.title_en}</h4>
                    <div>${a.authors}</div>
                    <button class="btn-pdf" data-pdf="${pdfSource || ''}" data-filename="${filename}">PDF</button>
                </div>
            `;
        }).join('');
        resultsDiv.querySelectorAll('.btn-pdf').forEach(btn => {
            btn.onclick = () => {
                const pdf = btn.getAttribute('data-pdf');
                const filename = btn.getAttribute('data-filename');
                if (pdf) downloadPDF(pdf, filename);
            };
        });
    };
    btn.onclick = search;
    input.onkeyup = (e) => { if(e.key === 'Enter') search(); };
}

// ----- UI АВТОРИЗАЦИИ -----
function updateUIForAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userMenu = document.getElementById('userMenu');
    const userNameSpan = document.getElementById('userName');
    const adminBtn = document.getElementById('adminPanelBtn');
    if (currentUser) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (userMenu) userMenu.style.display = 'inline-flex';
        if (userNameSpan) userNameSpan.innerText = currentUser.username;
        if (adminBtn) adminBtn.style.display = currentUser.role === 'admin' ? 'inline-block' : 'none';
    } else {
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (registerBtn) registerBtn.style.display = 'inline-block';
        if (userMenu) userMenu.style.display = 'none';
    }
}

function showModal(id) { document.getElementById(id).style.display = 'flex'; }
window.hideModal = function(id) { document.getElementById(id).style.display = 'none'; };

function showUserSubmissions() {
    if (!currentUser) return;
    const subs = getUserSubmissions(currentUser.username);
    const container = document.getElementById('userSubmissionsList');
    if (container) {
        container.innerHTML = subs.map(s => `
            <div class="submission-item">
                <strong>${s.title_ru}</strong> (${s.authors})<br>
                Статус: ${s.status}<br>
                <small>${new Date(s.createdAt).toLocaleDateString()}</small>
                ${s.pdfBase64 ? `<button class="btn-small" onclick="downloadPDF('${s.pdfBase64}', 'submission.pdf')">PDF</button>` : ''}
            </div>
        `).join('');
    }
    showModal('userSubmissionsModal');
}
function showAdminPanel() {
    if (!currentUser || currentUser.role !== 'admin') return;
    const pending = submissions.filter(s => s.status === 'pending');
    const container = document.getElementById('adminSubmissionsList');
    if (container) {
        container.innerHTML = pending.map(s => `
            <div class="submission-item" data-id="${s.id}">
                <strong>${s.title_ru}</strong> (${s.authors})<br>
                Пользователь: ${s.username}<br>
                <button class="accept-btn btn-primary">Принять</button>
                <button class="reject-btn btn-secondary">Отклонить</button>
                ${s.pdfBase64 ? `<button class="btn-small" onclick="downloadPDF('${s.pdfBase64}', 'submission.pdf')">PDF</button>` : ''}
            </div>
        `).join('');
        container.querySelectorAll('.accept-btn').forEach(btn => {
            btn.onclick = (e) => {
                const id = btn.closest('.submission-item').dataset.id;
                acceptSubmission(id);
                showAdminPanel();
                renderAllArticlesSections(currentLang);
            };
        });
        container.querySelectorAll('.reject-btn').forEach(btn => {
            btn.onclick = (e) => {
                const id = btn.closest('.submission-item').dataset.id;
                rejectSubmission(id);
                showAdminPanel();
            };
        });
    }
    showModal('adminPanelModal');
}

// ----- ЯЗЫК -----
function updateUILanguage(lang) {
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang][key]) el.innerText = translations[lang][key];
    });
    document.getElementById('logo-sub').innerText = lang === 'ru' ? 'научный журнал по искусству, культуре и технологиям' : 'scientific journal of art, culture & technology';
    renderAllArticlesSections(lang);
    renderEditorial(lang);
    renderAnnouncements(lang);
}

// ----- НАВИГАЦИЯ -----
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-menu button');
    navButtons.forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            if (!sectionId) return;
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active-section');
            });
            const activeSection = document.getElementById(sectionId);
            if (activeSection) {
                activeSection.classList.add('active-section');
            }
            navButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            if (sectionId === 'search') {
                setupSearch();
            }
        };
    });
}

// ----- ИНИЦИАЛИЗАЦИЯ -----
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    currentLang = 'ru';
    updateUILanguage(currentLang);
    updateUIForAuth();
    initNavigation();
    setupSearch();
    
    // Кнопки модалок
    document.getElementById('loginBtn').onclick = () => showModal('loginModal');
    document.getElementById('registerBtn').onclick = () => showModal('registerModal');
    document.getElementById('logoutBtn').onclick = () => { logout(); hideModal('userSubmissionsModal'); hideModal('adminPanelModal'); };
    document.getElementById('newSubmissionBtn').onclick = () => { if(currentUser) showModal('submissionModal'); else alert('Войдите'); };
    document.getElementById('mySubmissionsBtn').onclick = () => { if(currentUser) showUserSubmissions(); else alert('Войдите'); };
    document.getElementById('adminPanelBtn').onclick = () => { if(currentUser?.role === 'admin') showAdminPanel(); };
    document.getElementById('downloadTemplateBtn').onclick = downloadTemplate;
    
    // Логин
    document.getElementById('doLogin').onclick = () => {
        const user = document.getElementById('loginUsername').value;
        const pwd = document.getElementById('loginPassword').value;
        if(loginUser(user, pwd)) {
            hideModal('loginModal');
            updateUIForAuth();
            alert('Успешный вход');
        } else alert('Неверные данные');
    };
    
    // Регистрация
    document.getElementById('doRegister').onclick = () => {
        const firstName = document.getElementById('regFirstName').value;
        const lastName = document.getElementById('regLastName').value;
        const country = document.getElementById('regCountry').value;
        const email = document.getElementById('regEmail').value;
        const username = document.getElementById('regUsername').value;
        const pwd = document.getElementById('regPassword').value;
        const pwdConfirm = document.getElementById('regPasswordConfirm').value;
        const consentData = document.getElementById('regConsentData').checked;
        if (!firstName || !lastName || !country || !email || !username || !pwd) { alert('Заполните все поля'); return; }
        if (pwd !== pwdConfirm) { alert('Пароли не совпадают'); return; }
        if (!consentData) { alert('Согласие на обработку данных обязательно'); return; }
        const userData = { firstName, lastName, organization: document.getElementById('regOrganization').value, country, email, username, password: pwd, consentData: true, consentNotify: document.getElementById('regConsentNotify').checked, consentReview: document.getElementById('regConsentReview').checked };
        if(registerUser(userData)) {
            hideModal('registerModal');
            alert('Регистрация успешна, войдите');
        } else alert('Пользователь существует');
    };
    
    // Подача статьи
    document.getElementById('submitSubmission').onclick = async () => {
        if(!currentUser) return;
        const titleRu = document.getElementById('subTitleRu').value;
        const titleEn = document.getElementById('subTitleEn').value;
        const authors = document.getElementById('subAuthors').value;
        if (!titleRu || !titleEn || !authors) { alert('Заполните название и авторов'); return; }
        const fileInput = document.getElementById('subPdfFile');
        let pdfBase64 = null;
        if (fileInput.files.length > 0) {
            pdfBase64 = await new Promise(resolve => {
                const reader = new FileReader();
                reader.onload = e => resolve(e.target.result);
                reader.readAsDataURL(fileInput.files[0]);
            });
        } else { alert('Прикрепите PDF'); return; }
        const subData = {
            title_ru: titleRu, title_en: titleEn, authors: authors,
            abstract_ru: document.getElementById('subAbstractRu').value,
            abstract_en: document.getElementById('subAbstractEn').value,
            keywords: document.getElementById('subKeywords').value,
        };
        createSubmission(subData, pdfBase64, currentUser.username);
        hideModal('submissionModal');
        alert('Заявка отправлена');
        document.getElementById('subTitleRu').value = '';
        document.getElementById('subTitleEn').value = '';
        document.getElementById('subAuthors').value = '';
        document.getElementById('subAbstractRu').value = '';
        document.getElementById('subAbstractEn').value = '';
        document.getElementById('subKeywords').value = '';
        document.getElementById('subPdfFile').value = '';
    };
    
    // Переключение языка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLang = btn.dataset.lang;
            updateUILanguage(currentLang);
        };
    });
});