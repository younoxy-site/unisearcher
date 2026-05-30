// ==========================================
// DONNÉES DE BREACHES
// ==========================================

const BREACHES = [
    "BreachCompilation", "Collection #1", "Collection #2-5", "HaveIBeenPwned",
    "Stealer Log 2023", "Stealer Log 2024", "LinkedIn Scrape", "Facebook Leak 2021",
    "Twitter Data Leak 2023", "RockYou2021", "RockYou2024", "Adobe CC Breach",
    "Exploit.In Dump", "Nulled.to DB", "HackForums DB", "MySpace Leak",
    "Dropbox 2016", "LastPass Vault", "NordPass Leak", "Telegram Leak 2024",
    "Discord DM Spill", "Council DB 2024", "RedLine Stealer Logs",
    "Lumma Stealer Logs", "Vidar Stealer Logs", "Raccoon Stealer Logs"
];

const SOURCES = [
    "Dark Web Forum", "Dark Web Market", "Telegram Channel", "Discord Server",
    "Pastebin", "RaidForums", "BreachForums", "Exploit.in", "Nulled.to",
    "Infostealer Malware", "RedLine Stealer", "Lumma Stealer", "Vidar Stealer",
    "SQL Injection Attack", "Phishing Campaign", "Misconfigured S3 Bucket",
    "MongoDB No Auth", "ElasticSearch Exposure", "GitHub Repo", "Web Scraping"
];

const DATA_TYPES = [
    "Email, Password (plaintext)", "Email, Password Hash", "Email, Username, Password",
    "Email, Full Name, Phone", "Email, IP Address, User Agent",
    "Email, Password, 2FA Seeds", "Email, Password, Cookies",
    "Email, Password, Credit Card Last4", "Username, Email, Hashed Password",
    "Email, Password, DOB, SSN", "Full Profile: Name, Email, Phone, Address, DOB",
    "Email, API Keys, Tokens", "Email, Session Cookies, Browser Fingerprint",
    "Password (plaintext)", "Username, Email, IP, Registration Date",
    "Email, Discord ID, Discord Token", "Email, VPN Config, Browser History"
];

// ==========================================
// GÉNÉRATEUR DE NOMBRES PSEUDO-ALÉATOIRES
// ==========================================

class SeededRandom {
    constructor(seed) {
        this.seed = seed;
    }

    next() {
        this.seed = (this.seed * 9301 + 49297) % 233280;
        return this.seed / 233280;
    }

    range(min, max) {
        return Math.floor(this.next() * (max - min + 1)) + min;
    }

    choice(array) {
        return array[Math.floor(this.next() * array.length)];
    }
}

// ==========================================
// GÉNÉRATEUR DE RÉSULTATS MOCK
// ==========================================

function generateResults(query, queryType) {
    // Créer une graine basée sur la requête
    let seed = 0;
    for (let i = 0; i < query.length; i++) {
        seed += query.charCodeAt(i) * (i + 1);
    }
    seed = Math.abs(seed) % 1000000;

    const rng = new SeededRandom(seed);
    const results = [];
    const numBreaches = rng.range(1, 6);

    for (let i = 0; i < numBreaches; i++) {
        const year = rng.range(2016, 2025);
        const month = rng.range(1, 12);
        const day = rng.range(1, 28);

        const confidence = rng.range(65, 99);
        const entries = ['1', '2', '5', '12', '47', '153', '1,204', '12,893', '87,432', '1.2M'];

        results.push({
            breach: rng.choice(BREACHES),
            date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
            source: rng.choice(SOURCES),
            data: rng.choice(DATA_TYPES),
            confidence: `${confidence}%`,
            entries: `${rng.choice(entries)} entries found`,
            queryType: queryType,
            query: query
        });
    }

    return results;
}

// ==========================================
// GESTION DU FORMULAIRE DE RECHERCHE
// ==========================================

document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const queryType = document.getElementById('queryType').value;
    const queryValue = document.getElementById('queryValue').value.trim();

    if (!queryValue) {
        alert('Veuillez entrer une valeur de recherche');
        return;
    }

    // Afficher un message de chargement
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '<div class="card" style="text-align: center; color: #22c55e;">⏳ Recherche en cours...</div>';

    // Simuler un délai réseau
    setTimeout(() => {
        const results = generateResults(queryValue, queryType);
        displayResults(results, queryValue, queryType);
    }, 500);
});

// ==========================================
// AFFICHAGE DES RÉSULTATS
// ==========================================

function displayResults(results, query, queryType) {
    const resultsDiv = document.getElementById('results');

    if (results.length === 0) {
        resultsDiv.innerHTML = '<div class="card" style="text-align: center; color: #888888;">Aucun résultat trouvé</div>';
        return;
    }

    let html = `<p style="color: #888888; margin: 1rem 0; font-size: 14px;">
        <strong>${results.length}</strong> résultat(s) trouvé(s) pour <strong>"${query}"</strong> (Type: ${queryType})
    </p>`;

    results.forEach((result, index) => {
        html += `
            <div class="card">
                <div class="card-title">${result.breach} - ${result.date}</div>
                <div class="data-grid">
                    <div class="data-item">
                        <div class="data-label">Source</div>
                        <div class="data-value">${escapeHtml(result.source)}</div>
                    </div>
                    <div class="data-item">
                        <div class="data-label">Données Exposées</div>
                        <div class="data-value">${escapeHtml(result.data)}</div>
                    </div>
                    <div class="data-item">
                        <div class="data-label">Confiance</div>
                        <div class="data-value">${result.confidence}</div>
                    </div>
                    <div class="data-item">
                        <div class="data-label">Entrées Trouvées</div>
                        <div class="data-value">${result.entries}</div>
                    </div>
                </div>
            </div>
        `;
    });

    resultsDiv.innerHTML = html;

    // Scroll vers les résultats
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ==========================================
// UTILITAIRES
// ==========================================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ==========================================
// INITIALISATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('UniSearcher - Plateforme de recherche de données');
    console.log('Prêt à la recherche...');

    // Exemple de recherche au chargement (optionnel)
    // const exampleResults = generateResults('example@email.com', 'email');
    // console.log('Exemple de résultats:', exampleResults);
});

// ==========================================
// RACCOURCIS CLAVIER
// ==========================================

document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K pour focus sur la recherche
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('queryValue').focus();
    }

    // Ctrl/Cmd + Entrée pour soumettre
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        document.getElementById('searchForm').dispatchEvent(new Event('submit'));
    }
});

// ==========================================
// STOCKAGE LOCAL (HISTORIQUE)
// ==========================================

function saveSearchHistory(query, queryType) {
    let history = JSON.parse(localStorage.getItem('searchHistory') || '[]');
    history.unshift({ query, queryType, timestamp: new Date().toISOString() });
    history = history.slice(0, 10); // Garder les 10 dernières
    localStorage.setItem('searchHistory', JSON.stringify(history));
}

function loadSearchHistory() {
    return JSON.parse(localStorage.getItem('searchHistory') || '[]');
}

// ==========================================
// STATISTIQUES LOCALES
// ==========================================

function incrementSearchCount() {
    let count = parseInt(localStorage.getItem('searchCount') || '0');
    count++;
    localStorage.setItem('searchCount', count.toString());
}

function getSearchCount() {
    return parseInt(localStorage.getItem('searchCount') || '0');
}

// Incrémenter le compteur à chaque recherche
const originalSubmit = document.getElementById('searchForm').onsubmit;
document.getElementById('searchForm').addEventListener('submit', function() {
    incrementSearchCount();
    saveSearchHistory(
        document.getElementById('queryValue').value,
        document.getElementById('queryType').value
    );
});

// ==========================================
// ANALYTICS SIMPLE
// ==========================================

console.log(`%c🔍 UniSearcher - Plateforme de Recherche`, 'color: #22c55e; font-size: 16px; font-weight: bold;');
console.log(`%cRecherches effectuées: ${getSearchCount()}`, 'color: #888888;');
console.log(`%cHistorique disponible: ${loadSearchHistory().length} entrées`, 'color: #888888;');
