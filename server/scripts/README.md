# TrueLayer Data Processing Script

Ce script Python permet de récupérer les données bancaires via l'API TrueLayer.

## Installation

1. Assurez-vous d'avoir Python 3.7+ installé
2. Installez les dépendances :
   ```bash
   pip install -r requirements.txt
   ```

## Utilisation

Le script prend deux arguments obligatoires :
- Le token d'accès TrueLayer
- Le code d'autorisation TrueLayer

Exemple d'utilisation :
```bash
python process_truelayer.py <access_token> <auth_code>
```

## Sortie

Le script retourne un objet JSON contenant :
- La liste des comptes bancaires
- Pour chaque compte :
  - Le solde actuel
  - Les transactions des 90 derniers jours

## Gestion des erreurs

Le script gère les erreurs suivantes :
- Arguments manquants
- Erreurs d'API (400, 401, etc.)
- Problèmes de connexion réseau

En cas d'erreur, un message explicatif est affiché et le script se termine avec un code d'erreur non nul. 