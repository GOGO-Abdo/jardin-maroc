// Liste des images de plantes (remplace par tes URLs Google Drive)
const plantImages = [
    'https://drive.google.com/thumbnail?id=1XwpkQDouorbi84i91XNHhwqqGzSU8QFC&sz=w400',
    'https://drive.google.com/thumbnail?id=1ywMPfyQdP36Pmj2617qEZCWJcwvkLNCO&sz=w400',
    'https://drive.google.com/thumbnail?id=1TqWrv4jzlj7kEat6Ts60TWlvNvF47NIp&sz=w400',
    'https://drive.google.com/thumbnail?id=18ufIDLn32vEeQsjF_sLwV-A-kjQQkrNl&sz=w400'
];

// Éléments du DOM
const formScreen = document.getElementById('formScreen');
const displayScreen = document.getElementById('displayScreen');
const plantForm = document.getElementById('plantForm');
const garden = document.getElementById('garden');

// Fonction pour obtenir une image aléatoire
function getRandomPlantImage() {
    const randomIndex = Math.floor(Math.random() * plantImages.length);
    return plantImages[randomIndex];
}

// Gestion de la soumission du formulaire
plantForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const userName = document.getElementById('userName').value;
    const userMessage = document.getElementById('userMessage').value;
    
    // Ajouter la nouvelle plante
    addPlantToGarden(userName, userMessage);
    
    // Reset du formulaire
    plantForm.reset();
    
    // Message de confirmation
    alert('Merci ! Ta fleur a été plantée dans le jardin !');
});

// Fonction pour ajouter une plante au jardin
function addPlantToGarden(name, message) {
    const plantCard = document.createElement('div');
    plantCard.className = 'plant-card';
    
    const plantImage = document.createElement('img');
    plantImage.className = 'plant-image';
    plantImage.src = getRandomPlantImage();
    plantImage.alt = 'Plante magique';
    
    const plantName = document.createElement('div');
    plantName.className = 'plant-name';
    plantName.textContent = name;
    
    const plantMessage = document.createElement('div');
    plantMessage.className = 'plant-message';
    plantMessage.textContent = message;
    
    plantCard.appendChild(plantImage);
    plantCard.appendChild(plantName);
    plantCard.appendChild(plantMessage);
    
    // Ajouter au début du jardin
    garden.insertBefore(plantCard, garden.firstChild);
}

// Fonction pour basculer entre les écrans (pour toi en tant qu'admin)
function showDisplayScreen() {
    formScreen.classList.remove('active');
    displayScreen.classList.add('active');
}

function showFormScreen() {
    displayScreen.classList.remove('active');
    formScreen.classList.add('active');
}

// Au chargement, montrer l'écran de formulaire
showFormScreen();