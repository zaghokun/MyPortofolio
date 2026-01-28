const USERNAME = 'zaghokun';
const textElement = document.getElementById('typewriter');
const phrases = [
    "Fullstack & AI Engineer", 
    "System Architect", 
    "Data Scientist",
    "LLM Integrator"
]

async function fetchGithubStats() {
    try{
        const response = await fetch(`https://api.github.com/users/${USERNAME}`);
        const data = await response.json();

        document.getElementById('public-repos').innerText = data.public_repos;
        document.getElementById('followers').innerText = data.followers;

        console.log("Data Github fetched:", data);
    }catch(error){
        console.error("Gagal mengambil data Github:", error);
    }
}

let phraseIndex=0;
let charIndex=0;
let isDeleting=false;
let typeSpeed=100;

function typeEffect() {
    // PERBAIKAN: Definisikan currentPhrase di sini
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; 
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    // PERBAIKAN: Typo .length (bukan .lenght)
    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; 
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
    fetchGithubStats();
    typeEffect();
});