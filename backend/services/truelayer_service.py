import requests
from datetime import datetime, timedelta
from typing import Dict, List, Any, Optional
import os
from urllib.parse import urlencode

class TrueLayerService:
    def __init__(self):
        self.client_id = os.getenv('TRUELAYER_CLIENT_ID')
        self.client_secret = os.getenv('TRUELAYER_CLIENT_SECRET')
        self.redirect_uri = os.getenv('TRUELAYER_REDIRECT_URI', 'http://localhost:5173/callback')
        self.api_url = "https://api.truelayer-sandbox.com"
        self.auth_url = "https://auth.truelayer-sandbox.com"

    def get_auth_url(self, state: str = None) -> str:
        """Génère l'URL d'authentification TrueLayer avec un état pour la sécurité."""
        params = {
            "response_type": "code",
            "client_id": self.client_id,
            "scope": "info accounts balance cards transactions direct_debits standing_orders offline_access",
            "redirect_uri": self.redirect_uri,
            "providers": "uk-ob-all uk-oauth-all uk-cs-mock",
            "state": state or ""  # L'état permet de vérifier que la réponse vient bien de TrueLayer
        }
        return f"{self.auth_url}/?{urlencode(params)}"

    def exchange_code_for_tokens(self, auth_code: str) -> Dict[str, str]:
        """Échange le code d'autorisation contre des tokens d'accès."""
        response = requests.post(
            f"{self.api_url}/oauth2/token",
            data={
                "grant_type": "authorization_code",
                "client_id": self.client_id,
                "client_secret": self.client_secret,
                "code": auth_code,
                "redirect_uri": self.redirect_uri
            }
        )
        response.raise_for_status()
        return response.json()

    def refresh_access_token(self, refresh_token: str) -> Dict[str, str]:
        """Rafraîchit le token d'accès."""
        response = requests.post(
            f"{self.api_url}/oauth2/token",
            data={
                "grant_type": "refresh_token",
                "client_id": self.client_id,
                "client_secret": self.client_secret,
                "refresh_token": refresh_token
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
        """Récupère le solde d'un compte."""
        headers = {"Authorization": f"Bearer {access_token}"}
        response = requests.get(
            f"{self.api_url}/data/v1/accounts/{account_id}/balance",
            headers=headers
        )
        response.raise_for_status()
        return response.json().get("results", [{}])[0]

    def get_account_transactions(
        self,
        access_token: str,
        account_id: str,
        from_date: Optional[datetime] = None,
        to_date: Optional[datetime] = None
    ) -> List[Dict[str, Any]]:
        """Récupère les transactions d'un compte."""
        headers = {"Authorization": f"Bearer {access_token}"}
        
        if not from_date:
            from_date = datetime.now() - timedelta(days=90)
        if not to_date:
            to_date = datetime.now()
        
        params = {
            "from": from_date.strftime("%Y-%m-%d"),
            "to": to_date.strftime("%Y-%m-%d")
        }
        
        response = requests.get(
            f"{self.api_url}/data/v1/accounts/{account_id}/transactions",
            headers=headers,
            params=params
        )
        response.raise_for_status()
        return response.json().get("results", []) 