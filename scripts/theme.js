const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('resume-theme');

function setTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    themeToggle.checked = isDark;
}

setTheme(savedTheme || 'light');

themeToggle.addEventListener('change', () => {
    const nextTheme = themeToggle.checked ? 'dark' : 'light';
    localStorage.setItem('resume-theme', nextTheme);
    setTheme(nextTheme);
});