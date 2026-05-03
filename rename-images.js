import fs from 'fs';
import path from 'path';

const dir = 'src/assets/images';
const files = fs.readdirSync(dir);

const mapping = {
  'TABLEAU DE BORD.png': 'dashboard.png',
  'page de paiement (Comptabilité).png': 'payment.png',
  'bulletin de l\'élève.png': 'report-card.png',
  'page de comptabilité.png': 'accounting.png',
  'notes de l\'eleve.png': 'grades.png',
  'mode sombre.png': 'dark-mode.png',
  'Page de connexion.png': 'login.png',
  'page profil professeur.png': 'profile-teacher.png',
  'page liste du personnel.png': 'staff-list.png',
  'eleve en situation de dette.png': 'debt.png',
  'recu de paiement (page comptabilité).png': 'receipt.png'
};

files.forEach(file => {
  // Normalize filenames if they have weird characters from different systems
  const matchedKey = Object.keys(mapping).find(key => 
    file.includes(key.replace(/[^\x00-\x7F]/g, '')) || file === key
  );
  
  if (mapping[file]) {
    fs.renameSync(path.join(dir, file), path.join(dir, mapping[file]));
    console.log(`Renamed: ${file} -> ${mapping[file]}`);
  }
});
