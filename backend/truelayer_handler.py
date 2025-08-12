import requests
from datetime import datetime, timedelta
from typing import Dict, List, Any

class TrueLayerHandler:
    def __init__(self, client_id: str, client_secret: str):
        self.client_id = client_id
        self.client_secret = client_secret
        self.api_url = "https://api.truelayer-sandbox.com"
        self.auth_url = "https://auth.truelayer-sandbox.com"

    def exchange_code_for_token(self, auth_code: str, redirect_uri: str) -> Dict[str, str]:
        """Échange le code d'autorisation contre un access token."""
        response = requests.post(
            f"{self.auth_url}/connect/token",
            data={
                "grant_type": "authorization_code",
                "client_id": self.client_id,
                "client_secret": self.client_secret,
                "code": auth_code,
                "redirect_uri": redirect_uri
            }
        )
        response.raise_for_status()
        return response.json()

    def get_accounts(self, access_token: str) -> List[Dict[str, Any]]:
        """Récupère la liste des comptes bancaires."""
        headers = {"Authorization": f"Bearer {access_token}"}
        response = requests.get(f"{self.api_url}/data/v1/accounts", headers=headers)
        response.raise_for_status()
        return response.json().get("results", [])

    def get_account_balance(self, access_token: str, account_id: str) -> Dict[str, Any]:
        """Récupère le solde actuel d'un compte."""
        headers = {"Authorization": f"Bearer {access_token}"}
        response = requests.get(
            f"{self.api_url}/data/v1/accounts/{account_id}/balance",
            headers=headers
        )
        response.raise_for_status()
        return response.json().get("results", [{}])[0]

    def get_account_transactions(self, access_token: str, account_id: str) -> List[Dict[str, Any]]:
        """Récupère les transactions des 90 derniers jours."""
        headers = {"Authorization": f"Bearer {access_token}"}
        
        from_date = (datetime.now() - timedelta(days=90)).strftime("%Y-%m-%d")
        to_date = datetime.now().strftime("%Y-%m-%d")
        
        params = {
            "from": from_date,
            "to": to_date
        }
        
        response = requests.get(
            f"{self.api_url}/data/v1/accounts/{account_id}/transactions",
            headers=headers,
            params=params
        )
        response.raise_for_status()
        return response.json().get("results", []) 