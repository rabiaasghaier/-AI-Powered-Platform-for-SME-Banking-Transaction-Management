from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.user import User
from models.bank_data import BankAccount, Transaction
from services.truelayer_service import TrueLayerService
from datetime import datetime

bank_bp = Blueprint('bank', __name__)
truelayer_service = TrueLayerService()

@bank_bp.route('/accounts', methods=['GET'])
@jwt_required()
def get_bank_accounts():
    """Récupère tous les comptes bancaires de l'utilisateur."""
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    if not user.truelayer_access_token:
        return jsonify({'error': 'Bank connection not established'}), 400
        
    try:
        # Récupère les comptes depuis TrueLayer
        accounts = truelayer_service.get_accounts(user.truelayer_access_token)
        
        # Met à jour ou crée les comptes dans la base de données
        for account_data in accounts:
            account = BankAccount.query.filter_by(account_id=account_data['account_id']).first()
            if not account:
                account = BankAccount(
                    user_id=user_id,
                    account_id=account_data['account_id'],
                    account_type=account_data['account_type'],
                    account_number=account_data.get('account_number'),
                    sort_code=account_data.get('sort_code'),
                    currency=account_data.get('currency'),
                    provider=account_data.get('provider', {}).get('display_name')
                )
                db.session.add(account)
            
            # Met à jour le solde
            balance = truelayer_service.get_account_balance(
                user.truelayer_access_token,
                account_data['account_id']
            )
            account.current_balance = balance.get('current')
            account.available_balance = balance.get('available')
            account.last_sync = datetime.utcnow()
            
        db.session.commit()
        
        # Retourne les comptes mis à jour
        accounts = BankAccount.query.filter_by(user_id=user_id).all()
        return jsonify({
            'accounts': [{
                'id': acc.id,
                'account_type': acc.account_type,
                'account_number': acc.account_number,
                'current_balance': acc.current_balance,
                'available_balance': acc.available_balance,
                'currency': acc.currency,
                'provider': acc.provider,
                'last_sync': acc.last_sync.isoformat()
            } for acc in accounts]
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@bank_bp.route('/accounts/<int:account_id>/transactions', methods=['GET'])
@jwt_required()
def get_account_transactions(account_id):
    """Récupère les transactions d'un compte spécifique."""
    user_id = get_jwt_identity()
    account = BankAccount.query.filter_by(id=account_id, user_id=user_id).first()
    
    if not account:
        return jsonify({'error': 'Account not found'}), 404
        
    user = User.query.get(user_id)
    if not user.truelayer_access_token:
        return jsonify({'error': 'Bank connection not established'}), 400
        
    try:
        # Récupère les transactions depuis TrueLayer
        transactions = truelayer_service.get_account_transactions(
            user.truelayer_access_token,
            account.account_id
        )
        
        # Met à jour ou crée les transactions dans la base de données
        for trans_data in transactions:
            transaction = Transaction.query.filter_by(
                transaction_id=trans_data['transaction_id']
            ).first()
            
            if not transaction:
                transaction = Transaction(
                    account_id=account.id,
                    transaction_id=trans_data['transaction_id'],
                    amount=trans_data['amount'],
                    currency=trans_data['currency'],
                    description=trans_data.get('description'),
                    transaction_type=trans_data.get('transaction_type'),
                    merchant_name=trans_data.get('merchant_name'),
                    merchant_category=trans_data.get('merchant_category'),
                    timestamp=datetime.fromisoformat(trans_data['timestamp'].replace('Z', '+00:00')),
                    running_balance=trans_data.get('running_balance', {}).get('amount'),
                    metadata=trans_data.get('meta', {})
                )
                db.session.add(transaction)
                
        db.session.commit()
        
        # Retourne les transactions mises à jour
        transactions = Transaction.query.filter_by(account_id=account.id)\
            .order_by(Transaction.timestamp.desc())\
            .all()
            
        return jsonify({
            'transactions': [{
                'id': t.id,
                'amount': t.amount,
                'currency': t.currency,
                'description': t.description,
                'merchant_name': t.merchant_name,
                'merchant_category': t.merchant_category,
                'timestamp': t.timestamp.isoformat(),
                'running_balance': t.running_balance
            } for t in transactions]
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400 