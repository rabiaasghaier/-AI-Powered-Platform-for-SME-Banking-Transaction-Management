#!/usr/bin/env python3
import sys
import json
import requests
from datetime import datetime, timedelta
from typing import Dict, List, Any

# Configuration de l'API TrueLayer - Utilisation de l'URL sandbox
API_BASE_URL = "https://api.truelayer-sandbox.com"

def get_accounts(access_token: str) -> List[Dict[str, Any]]:
    """Récupère la liste des comptes bancaires."""
    headers = {"Authorization": f"Bearer {access_token}"}
    response = requests.get(f"{API_BASE_URL}/data/v1/accounts", headers=headers)
    response.raise_for_status()
    return response.json().get("results", [])

def get_account_balance(access_token: str, account_id: str) -> Dict[str, Any]:
    """Récupère le solde actuel d'un compte."""
    headers = {"Authorization": f"Bearer {access_token}"}
    response = requests.get(f"{API_BASE_URL}/data/v1/accounts/{account_id}/balance", headers=headers)
    response.raise_for_status()
    return response.json().get("results", [{}])[0]

def get_account_transactions(access_token: str, account_id: str) -> List[Dict[str, Any]]:
    """Récupère les transactions des 90 derniers jours."""
    headers = {"Authorization": f"Bearer {access_token}"}
    
    # Calcul de la date de début (90 jours en arrière)
    from_date = (datetime.now() - timedelta(days=90)).strftime("%Y-%m-%d")
    to_date = datetime.now().strftime("%Y-%m-%d")
    
    params = {
        "from": from_date,
        "to": to_date
    }
    
    response = requests.get(
        f"{API_BASE_URL}/data/v1/accounts/{account_id}/transactions",
        headers=headers,
        params=params
    )
    response.raise_for_status()
    return response.json().get("results", [])

def main():
    # Vérification des arguments
    if len(sys.argv) != 3:
        print("Erreur: Veuillez fournir le token d'accès et le code d'autorisation")
        print("Usage: python process_truelayer.py <access_token> <auth_code>")
        sys.exit(1)
    
    access_token = sys.argv[1]
    auth_code = sys.argv[2]  # Non utilisé pour l'instant mais pourrait servir pour rafraîchir le token
    
    try:
        # Récupération des données
        result = {"accounts": []}
        
        # Liste des comptes
        accounts = get_accounts(access_token)
        
        # Pour chaque compte, récupérer le solde et les transactions
        for account in accounts:
            account_id = account["account_id"]
            account_data = {
                "account_info": account,
                "balance": get_account_balance(access_token, account_id),
                "transactions": get_account_transactions(access_token, account_id)
            }
            result["accounts"].append(account_data)
        
        # Affichage du résultat en JSON
        print(json.dumps(result, indent=2))
        
    except requests.exceptions.RequestException as e:
        print(f"Erreur lors de l'appel à l'API TrueLayer: {str(e)}", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"Erreur inattendue: {str(e)}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()