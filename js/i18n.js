const translations = {
  pl: {
    'meta.title': 'CV | Dawid Kuczma - Junior Full-Stack Developer',
    'meta.description':
      'CV Dawida Kuczmy – Junior Full-Stack Developer. Projekty: job-tracker (FastAPI, React, TypeScript), it-market-etl (Python, PostgreSQL, pytest) oraz Portfolio.',
    'nav.langSwitchLabel': 'Wybór języka',
    'nav.githubAlt': 'Profil GitHub – Dawid Kuczma',
    'nav.linkedinAlt': 'Profil LinkedIn – Dawid Kuczma',
    'nav.emailAlt': 'Wyślij e-mail do Dawida Kuczmy',
    'nav.emailTitle': 'Napisz e-mail do Dawida Kuczmy',
    'nav.avatarAlt': 'Zdjęcie profilowe – Dawid Kuczma',
    'hero.role': 'Junior Full-Stack Developer',
    'hero.greeting': 'Cześć!',
    'hero.introPrefix': 'Jestem',
    'hero.intro':
      'Studiuję informatykę (inżynieria oprogramowania) i piszę aplikacje webowe w Pythonie (FastAPI), PostgreSQL, React i TypeScript. Do projektów dokładam testy w pytest, pilnuję lintera i podpinam CI w GitHub Actions.',
    'hero.portfolioBtn': 'Zobacz portfolio',
    'hero.cvBtn': 'Pobierz CV (PDF)',
    'hero.cvHref': 'assets/cv/Dawid_Kuczma_CV_PL.pdf',
    'hero.cvFile': 'Dawid_Kuczma_CV_PL.pdf',
    'skills.title': 'Umiejętności',
    'skills.languages': 'Języki',
    'skills.backend': 'Backend i dane',
    'skills.backendItemNorm': 'normalizacja danych',
    'skills.frontend': 'Frontend',
    'skills.frontendItemReact': 'React (hooki, stan aplikacji)',
    'skills.testing': 'Testowanie i jakość kodu',
    'skills.testingItemPytest': 'pytest (testy jednostkowe i integracyjne)',
    'skills.devops': 'Narzędzia i DevOps',
    'skills.extraLabel': 'Dodatkowe (podstawy / uczelniane):',
    'projects.title': 'Projekty',
    'projects.demoLink': 'Zobacz projekt',
    'projects.frontendDemoLink': 'Demo (frontend)',
    'projects.docsLink': 'Architektura / README',
    'projects.sourceLink': 'Kod źródłowy',
    'projects.jobTracker.desc':
      "Aplikacja webowa do śledzenia własnych rekrutacji. Łączy bazę ofert z pipeline'u ETL z tablicą Kanban (drag & drop), widokiem tabeli i zapisywaniem wersji wysłanego CV. Dane aplikacji są oddzielone od ofert z ETL-a, więc kolejne pobieranie nie nadpisuje statusów ani notatek. Backend ma 14 testów w pytest i CI w GitHub Actions; frontend sprawdzam Oxlintem i TypeScriptem.",
    'projects.jobTracker.alt1': 'job-tracker – widok tablicy Kanban',
    'projects.jobTracker.alt2': 'job-tracker – widok ofert i filtrów',
    'projects.jobTracker.sliderLabel': 'Porównanie zrzutów ekranu projektu job-tracker',
    'projects.etl.desc':
      'Pipeline ETL w Pythonie, który zbiera oferty IT z 4 API (Remotive, JustJoin.it, Solid.jobs, Jobicy) i przelicza stawki na PLN przez API NBP. Radzi sobie z błędami połączenia (retry) i zapisuje dane do PostgreSQL bez duplikatów. Środowisko stoi w Dockerze, a 62 testy w pytest sprawdzają parsowanie stawek, retry i migracje (plus Ruff i CI w GitHub Actions).',
    'projects.etl.alt1': "it-market-etl – schemat pipeline'u i wyniki testów",
    'projects.country.desc':
      'Przeglądarka państw oparta na REST API z wyszukiwaniem, filtrowaniem po regionach, sortowaniem i osobnym widokiem szczegółów dla każdego kraju.',
    'projects.country.alt1': 'Country Explorer – widok listy państw',
    'projects.country.alt2': 'Country Explorer – widok szczegółów wybranego państwa',
    'projects.country.sliderLabel': 'Porównanie zrzutów ekranu projektu Country Explorer',
    'projects.portfolio.desc':
      'Strona zbiorcza z moimi projektami i animowanym tłem zbudowanym w Canvas, SCSS i czystym JavaScripcie.',
    'projects.portfolio.alt1': 'Portfolio – widok główny z siatką projektów',
    'projects.portfolio.alt2': 'Portfolio – interaktywny widok menu projektów',
    'projects.portfolio.sliderLabel': 'Porównanie zrzutów ekranu projektu Portfolio',
    'education.title': 'Edukacja',
    'education.ukenSchool': 'Uniwersytet Komisji Edukacji Narodowej w Krakowie',
    'education.ukenDate': 'październik 2025 – obecnie',
    'education.ukenDetails':
      'Informatyka (studia inżynierskie), specjalność: Inżynieria oprogramowania',
    'education.techLine': 'Technikum nr 3 w Sanoku (2017–2021) — Technik Mechatronik',
    'footer.location': 'Kraków',
    'footer.socialsLabel': 'Linki społecznościowe',
  },
  en: {
    'meta.title': 'CV | Dawid Kuczma - Junior Full-Stack Developer',
    'meta.description':
      'CV of Dawid Kuczma – Junior Full-Stack Developer. Projects: job-tracker (FastAPI, React, TypeScript), it-market-etl (Python, PostgreSQL, pytest), and Portfolio.',
    'nav.langSwitchLabel': 'Language switcher',
    'nav.githubAlt': 'GitHub profile of Dawid Kuczma',
    'nav.linkedinAlt': 'LinkedIn profile of Dawid Kuczma',
    'nav.emailAlt': 'Send email to Dawid Kuczma',
    'nav.emailTitle': 'Email Dawid Kuczma',
    'nav.avatarAlt': 'Profile picture of Dawid Kuczma',
    'hero.role': 'Junior Full-Stack Developer',
    'hero.greeting': 'Hi!',
    'hero.introPrefix': "I'm",
    'hero.intro':
      'Computer Science student (Software Engineering) building web applications with Python (FastAPI), PostgreSQL, React, and TypeScript. I back my projects with pytest tests, linters, and GitHub Actions CI.',
    'hero.portfolioBtn': 'View portfolio',
    'hero.cvBtn': 'Download CV (PDF)',
    'hero.cvHref': 'assets/cv/Dawid_Kuczma_CV_EN.pdf',
    'hero.cvFile': 'Dawid_Kuczma_CV_EN.pdf',
    'skills.title': 'Skills',
    'skills.languages': 'Languages',
    'skills.backend': 'Backend & Data',
    'skills.backendItemNorm': 'data normalization',
    'skills.frontend': 'Frontend',
    'skills.frontendItemReact': 'React (hooks, app state)',
    'skills.testing': 'Testing & Code Quality',
    'skills.testingItemPytest': 'pytest (unit & integration tests)',
    'skills.devops': 'Tools & DevOps',
    'skills.extraLabel': 'Additional (basics / coursework):',
    'projects.title': 'Projects',
    'projects.demoLink': 'View project',
    'projects.frontendDemoLink': 'Frontend demo',
    'projects.docsLink': 'Architecture / README',
    'projects.sourceLink': 'Source code',
    'projects.jobTracker.desc':
      'Web app for tracking job applications. Pairs an ETL-fed listings database with a drag-and-drop Kanban board, a table view, and CV version tracking. Application data is kept separate from ETL listings, so re-fetching never overwrites statuses or notes. The backend has 14 pytest tests and GitHub Actions CI; the frontend is checked with Oxlint and TypeScript.',
    'projects.jobTracker.alt1': 'job-tracker – Kanban board view',
    'projects.jobTracker.alt2': 'job-tracker – job offers and filters view',
    'projects.jobTracker.sliderLabel': 'Compare job-tracker screenshots',
    'projects.etl.desc':
      'Python ETL pipeline that pulls IT job listings from 4 APIs (Remotive, JustJoin.it, Solid.jobs, Jobicy) and converts salaries to PLN via the NBP API. Handles connection errors with retries and writes to PostgreSQL without duplicates. The environment runs in Docker, and 62 pytest tests cover salary parsing, retries, and migrations (plus Ruff and GitHub Actions CI).',
    'projects.etl.alt1': 'it-market-etl – pipeline diagram and test results',
    'projects.country.desc':
      'Country browser powered by a REST API, featuring search, region filtering, sorting, and a dedicated detail view for each country.',
    'projects.country.alt1': 'Country Explorer – countries list view',
    'projects.country.alt2': 'Country Explorer – selected country details view',
    'projects.country.sliderLabel': 'Compare Country Explorer screenshots',
    'projects.portfolio.desc':
      'A hub page showcasing my projects, featuring an animated background built with Canvas, SCSS, and vanilla JavaScript.',
    'projects.portfolio.alt1': 'Portfolio – main project grid view',
    'projects.portfolio.alt2': 'Portfolio – interactive project menu view',
    'projects.portfolio.sliderLabel': 'Compare Portfolio screenshots',
    'education.title': 'Education',
    'education.ukenSchool': 'University of the National Education Commission in Kraków',
    'education.ukenDate': 'October 2025 – present',
    'education.ukenDetails': 'B.Eng. in Computer Science, specialization: Software Engineering',
    'education.techLine': 'Technikum nr 3 in Sanok (2017–2021) — Mechatronics Technician',
    'footer.location': 'Kraków, Poland',
    'footer.socialsLabel': 'Social links',
  },
};

const STORAGE_KEY = 'cv-lang';

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pl' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pl';
}

function applyLanguage(lang, buttons) {
  const dict = translations[lang] || translations.pl;

  document.documentElement.lang = lang;
  document.title = dict['meta.title'];

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict['meta.description']);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(',').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key && dict[key] !== undefined) {
        el.setAttribute(attr, dict[key]);
      }
    });
  });

  const cvLink = document.getElementById('cv-download-link');
  if (cvLink) {
    cvLink.setAttribute('href', dict['hero.cvHref']);
    cvLink.setAttribute('download', dict['hero.cvFile']);
  }

  buttons.forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

export function initI18n() {
  const buttons = Array.from(document.querySelectorAll('.lang-switch__btn'));
  applyLanguage(getInitialLang(), buttons);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!translations[lang]) return;
      applyLanguage(lang, buttons);
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // ignore storage errors
      }
    });
  });
}
