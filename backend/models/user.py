from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime
from extensions import db

class User(db.Model):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True)
    company_name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, nullable=False)
    phone_number = Column(String(20))
    company_size = Column(Integer)
    annual_revenue = Column(Float)
    location = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    truelayer_access_token = Column(String(512))
    truelayer_refresh_token = Column(String(512))
    truelayer_state = Column(String(64))  # Pour stocker l'état de l'authentification TrueLayer 