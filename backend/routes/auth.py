from flask import Blueprint, request, jsonify, current_app
from werkzeug.security import generate_password_hash, check_password_hash
from models.user import User
from services.truelayer_service import TrueLayerService
from sqlalchemy.exc import IntegrityError
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from extensions import db
import secrets

auth_bp = Blueprint('auth', __name__)
truelayer_service = TrueLayerService()

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    
    required_fields = ['company_name', 'email', 'phone_number', 'company_size', 'annual_revenue', 'location']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    try:
        new_user = User(
            company_name=data['company_name'],
            email=data['email'],
            phone_number=data['phone_number'],
            company_size=data['company_size'],
            annual_revenue=data['annual_revenue'],
            location=data['location']
        )
        db.session.add(new_user)
        db.session.commit()
        
        access_token = create_access_token(identity=new_user.id)
        return jsonify({
            'message': 'Registration successful',
            'access_token': access_token
        }), 201
        
    except IntegrityError:
        db.session.rollback()
        return jsonify({'error': 'Email already registered'}), 400

@auth_bp.route('/truelayer/auth', methods=['GET'])
@jwt_required()
def get_truelayer_auth_url():
    """Génère l'URL d'authentification TrueLayer avec un état sécurisé."""
    user_id = get_jwt_identity()
    
    # Générer un état sécurisé pour la vérification du callback
    state = secrets.token_urlsafe(32)
    
    # Stocker l'état dans la base de données pour vérification ultérieure
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
        
    # L'état pourrait être stocké dans la session ou dans la base de données
    # Ici, nous utilisons un champ temporaire dans la base de données
    user.truelayer_state = state
    db.session.commit()
    
    auth_url = truelayer_service.get_auth_url(state=state)
    return jsonify({'auth_url': auth_url})

@auth_bp.route('/truelayer/callback', methods=['POST'])
def truelayer_callback():
    """Gère le callback de TrueLayer après l'authentification."""
    data = request.get_json()
    
    if not data or 'code' not in data or 'state' not in data:
        return jsonify({'error': 'Missing code or state parameter'}), 400
    
    # Vérifier l'état pour la sécurité
    user = User.query.filter_by(truelayer_state=data['state']).first()
    if not user:
        return jsonify({'error': 'Invalid state parameter'}), 400
        
    try:
        # Échange le code contre des tokens
        tokens = truelayer_service.exchange_code_for_tokens(data['code'])
        
        # Met à jour l'utilisateur avec les tokens
        user.truelayer_access_token = tokens['access_token']
        user.truelayer_refresh_token = tokens['refresh_token']
        user.truelayer_state = None  # Effacer l'état après utilisation
        db.session.commit()
        
        # Créer un nouveau token JWT pour la session
        access_token = create_access_token(identity=user.id)
        
        return jsonify({
            'message': 'Bank connection successful',
            'access_token': access_token
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400 