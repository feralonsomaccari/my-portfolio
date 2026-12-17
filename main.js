const THEME_KEY = "theme";

const applyTheme = (isDark) => {
  const body = document.querySelector(".wrapper");
  const themeSwitch = document.querySelector(".toggle");
  const lampAnimation = document.querySelector(".lamp");

  const lightBgColor = "#fff";
  const darkBgColor = "#191919";

  document.documentElement.style.background = isDark ? darkBgColor : lightBgColor;
  body.classList.toggle("body--dark", isDark);
  lampAnimation.classList.toggle("lamp--dark", isDark);
  themeSwitch.checked = isDark;

  document.querySelectorAll(".text").forEach(text => text.classList.toggle("text--dark", isDark));
  document.querySelectorAll(".link").forEach(link => link.classList.toggle("link--dark", isDark));
  document.querySelectorAll(".section").forEach(section => section.classList.toggle("section--dark", isDark));
};

const storeTheme = (isDark) => {
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch (error) {
    // Storage can be unavailable (private mode, blocked cookies) - the theme still applies for this visit.
  }
};

const getStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch (error) {
    return null;
  }
};

const handleThemeToggle = () => {
  const isDark = !document.querySelector(".wrapper").classList.contains("body--dark");
  applyTheme(isDark);
  storeTheme(isDark);
};

const initTheme = () => {
  const storedTheme = getStoredTheme();
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(storedTheme ? storedTheme === "dark" : prefersDark);
};

function triggerFireworks(event) {
  const fireworks = document.querySelector('.fireworks');
  const numParticles = 20;
  const colors = ['#ff0', '#ff6347', '#ff1493', '#00f', '#32cd32'];

  const { top, left, width, height } = event.target.getBoundingClientRect();
  const centerX = left + width / 2;
  const centerY = top + height / 2;

  for (let i = 0; i < numParticles; i++) {
    const angle = Math.random() * 360;
    const distance = Math.random() * 100 + 50;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    const particle = document.createElement('div');
    particle.classList.add('particle');

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.backgroundColor = randomColor;

    particle.style.left = `${centerX + window.scrollX - 3}px`;
    particle.style.top = `${centerY + window.scrollY - 3}px`;
    particle.style.setProperty('--x', `${x}px`);
    particle.style.setProperty('--y', `${y}px`);

    fireworks.appendChild(particle);

    setTimeout(() => particle.remove(), 1000);
  }
}

document.querySelector(".toggle").addEventListener("click", handleThemeToggle);

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", event => {
  if (!getStoredTheme()) applyTheme(event.matches);
});

initTheme();


// Keep "present" durations current, e.g. "(1 year, 2 months)". Counts the start month, like the other entries.
const formatDuration = (since) => {
  const [year, month] = since.split("-").map(Number);
  const now = new Date();
  const totalMonths = (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month) + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];
  if (years) parts.push(`${years} year${years > 1 ? "s" : ""}`);
  if (months) parts.push(`${months} month${months > 1 ? "s" : ""}`);
  return `(${parts.join(", ")})`;
};

document.querySelectorAll("[data-since]").forEach(el => {
  el.textContent = formatDuration(el.dataset.since);
});

// Copy email to clipboard; mailto links fail for webmail users with no mail app set up.
document.querySelectorAll("[data-copy]").forEach(btn => {
  const status = btn.parentElement.querySelector(".email-copy__status");
  let timer;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      status.textContent = "Copied!";
    } catch (error) {
      status.textContent = "Copy failed, select the address instead";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ""; }, 2000);
  });
});
