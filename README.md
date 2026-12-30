# ROHINA pour ordinateur et mobile

Partage des fichiers entre tes appareils sur le même réseau local, même sans accès à Internet.

## Télécharger ROHINA

**[Ouvrir la page de téléchargement](https://rohina-corporation.github.io/rohina-releases/)** pour choisir la version adaptée à ton appareil et consulter l’aide à l’installation.

| Système | Version | Téléchargement |
| --- | --- | --- |
| **Windows** | 0.8.0 | [Windows x64 (.exe)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.8.0/ROHINA_0.8.0_x64-setup.exe) |
| **Mac** | 0.8.0 | [Apple Silicon (.dmg)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.8.0/ROHINA_0.8.0_aarch64.dmg)<br>[Intel (.dmg)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.8.0/ROHINA_0.8.0_x64.dmg) |
| **Linux x64** | 0.8.0 | [Ubuntu et Debian (.deb)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.8.0/ROHINA_0.8.0_amd64.deb)<br>[Fedora (.rpm)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.8.0/ROHINA_0.8.0_x86_64.rpm)<br>[AppImage](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.8.0/ROHINA_0.8.0_amd64.AppImage) |
| **Android** | 0.7.3 | [Télécharger l’APK ARM64](https://github.com/rohina-corporation/rohina-releases/releases/download/android-v0.7.3/ROHINA-Mobile-0.7.3-arm64.apk)<br>[Voir la version mobile](https://github.com/rohina-corporation/rohina-releases/releases/tag/android-v0.7.3) |

**Quel Mac choisir ?** Dans le menu Apple, ouvre « À propos de ce Mac ». Choisis Apple Silicon si tu vois une puce Apple M1, M2 ou plus récente, ou Intel si tu vois un processeur Intel.

> Les versions Mac sont signées localement, sans certificat Apple Developer ID ni notarisation. macOS peut bloquer leur ouverture.

### Installation

- **Windows** nécessite Microsoft Edge WebView2. Si tu utilises ROHINA 0.3.1 ou une version antérieure, quitte l’application depuis la zone de notification avant l’installation.
- **Linux** — si tu choisis l’AppImage, rends le fichier exécutable. Prévois Zenity ou KDialog pour choisir un dossier et un service de secrets compatible pour Premium.
- **Android** — si tu utilises une préversion de test, exporte tes fichiers reçus avant de la désinstaller. [Consulter les instructions pour Android](https://github.com/rohina-corporation/rohina-releases/releases/tag/android-v0.7.3).

### Entre deux téléphones sans Wi-Fi commun

Dans **Envoyer**, choisis **Créer une connexion**. Sur le second téléphone, ouvre **Recevoir** et scanne le code. Confirme si Android le demande et compare les codes. Tu peux sélectionner les fichiers avant ou après la connexion.

### Premier transfert

Ouvre ROHINA sur les deux appareils et autorise l’accès au réseau local si nécessaire. Sur un réseau filaire, active Ethernet. Choisis le destinataire et compare les codes. Tant que les appareils restent connectés, tu peux envoyer des fichiers dans les deux sens.

Pour les échanges avec Android, limite chaque sélection à 1 Go. Au-delà de 1 Go entre ordinateurs, Premium est requis sur l’appareil qui envoie.

### Mises à jour

Pour rechercher une mise à jour, choisis **Vérifier les mises à jour**. Sur Android, ce bouton se trouve dans **Mon appareil**.

Pour une installation manuelle, un seul téléchargement du tableau suffit. Les fichiers `latest.json`, `.sig` et `.app.tar.gz` servent aux mises à jour intégrées.

[Ordinateur 0.8.0](https://github.com/rohina-corporation/rohina-releases/releases/tag/v0.8.0) · [Toutes les versions](https://github.com/rohina-corporation/rohina-releases/releases)
