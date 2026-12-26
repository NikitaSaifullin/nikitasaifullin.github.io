
const navbar = document.querySelector('.navbar');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id]');
const themeToggle = document.querySelector('.theme-toggle');
const themeStorageKey = 'site-theme';

const setTheme = theme => {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Включить светлую тему' : 'Включить тёмную тему'
    );
};

let savedTheme;
try {
    savedTheme = window.localStorage.getItem(themeStorageKey);
} catch (error) {
    console.warn('Не удалось загрузить сохранённую тему.', error);
}

setTheme(savedTheme === 'dark' ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);

    try {
        window.localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
        console.warn('Не удалось сохранить выбранную тему.', error);
    }
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;

        event.preventDefault();
        menuToggle.classList.remove('open');
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');

        const top = target.getBoundingClientRect().top + window.scrollY - 68;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

const updateHeader = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    let activeId = 'home';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 160) {
            activeId = section.id;
        }
    });

    navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
};

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const revealElements = document.querySelectorAll(
    '.section-heading, .about-content, .projects-grid, .contact-content'
);

if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => revealObserver.observe(element));
} else {
    revealElements.forEach(element => element.classList.add('visible'));
}

const emailButton = document.querySelector('.email-button');
emailButton.addEventListener('click', async () => {
    const email = emailButton.dataset.email;
    const label = emailButton.querySelector('.copy-label');

    try {
        await navigator.clipboard.writeText(email);
        label.textContent = 'скопировано';
    } catch {
        window.location.href = `mailto:${email}`;
        return;
    }

    window.setTimeout(() => {
        label.textContent = 'скопировать';
    }, 1800);
});
