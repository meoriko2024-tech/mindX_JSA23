const themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = () => {
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark')
        themeBtn.textContent = "Light Mode";
    } else {
        localStorage.setItem('theme', 'light');
        themeBtn.textContent = "Dark Mode";
    }
};

const savedTheme = localStorage.getItem('theme');
if(savedTheme === "dark") {
    document.body.classList.add('dark');
    themeBtn.textContent = "Light Mode";
} else {
    themeBtn.textContent = "Dark Mode";
}