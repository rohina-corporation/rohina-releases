# ROHINA pour ordinateur et mobile

Partage des fichiers entre tes appareils sur le même réseau local, même sans accès à Internet.

## Télécharger ROHINA

| Système | Version | Téléchargement |
| --- | --- | --- |
| **Windows** | 0.7.2 | [Windows x64 (.exe)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.7.2/ROHINA_0.7.2_x64-setup.exe) |
| **Mac** | 0.7.1 | [Apple Silicon (.dmg)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.7.1/ROHINA_0.7.1_aarch64.dmg)<br>[Intel (.dmg)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.7.1/ROHINA_0.7.1_x64.dmg) |
| **Linux x64** | 0.7.1 | [Ubuntu et Debian (.deb)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.7.1/ROHINA_0.7.1_amd64.deb)<br>[Fedora (.rpm)](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.7.1/ROHINA_0.7.1_x86_64.rpm)<br>[AppImage](https://github.com/rohina-corporation/rohina-releases/releases/download/v0.7.1/ROHINA_0.7.1_amd64.AppImage) |
| **Android** | 0.6.6 | [Télécharger l’APK ARM64](https://github.com/rohina-corporation/rohina-releases/releases/download/android-v0.6.6/ROHINA-Mobile-0.6.6-arm64.apk)<br>[Voir la version mobile](https://github.com/rohina-corporation/rohina-releases/releases/tag/android-v0.6.6) |

**Quel Mac choisir ?** Dans le menu Apple, ouvre « À propos de ce Mac ». Choisis Apple Silicon si tu vois une puce Apple M1, M2 ou plus récente, ou Intel si tu vois un processeur Intel.

> Les versions Mac sont signées localement, sans certificat Apple Developer ID ni notarisation. macOS peut bloquer leur ouverture.

### Installation

- **Windows** nécessite Microsoft Edge WebView2. Si tu utilises ROHINA 0.3.1 ou une version antérieure, quitte l’application depuis la zone de notification avant l’installation.
- **Linux** — si tu choisis l’AppImage, rends le fichier exécutable. Prévois Zenity ou KDialog pour choisir un dossier et un service de secrets compatible pour Premium.
- **Android** — si tu utilises une préversion de test, exporte tes fichiers reçus avant de la désinstaller. [Consulter les instructions pour Android](https://github.com/rohina-corporation/rohina-releases/releases/tag/android-v0.6.6).

### Premier transfert

Ouvre ROHINA sur les deux appareils et autorise l’accès au réseau local si nécessaire. Sur un réseau filaire, active Ethernet. Choisis le destinataire et compare les codes. Tant que les appareils restent connectés, tu peux envoyer des fichiers dans les deux sens.

Pour les échanges avec Android, limite chaque sélection à 1 Go. Au-delà de 1 Go entre ordinateurs, Premium est requis sur l’appareil qui envoie.

### Mises à jour

Pour installer ROHINA 0.7.2 sur Windows, télécharge le fichier .exe du tableau. La mise à jour intégrée sur ordinateur reste sur la version 0.7.1. Sur Android, ouvre **Mon appareil** puis **Vérifier les mises à jour**.

Pour une installation manuelle, un seul téléchargement du tableau suffit. Les fichiers `latest.json`, `.sig` et `.app.tar.gz` servent aux mises à jour intégrées.

[Windows 0.7.2](https://github.com/rohina-corporation/rohina-releases/releases/tag/v0.7.2) · [Toutes les versions](https://github.com/rohina-corporation/rohina-releases/releases)
