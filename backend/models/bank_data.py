from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from extensions import db

class BankAccount(db.Model):
    __tablename__ = 'bank_accounts'

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    account_id = Column(String(255), unique=True)
    account_type = Column(String(50))
    account_number = Column(String(50))
    sort_code = Column(String(50))
    currency = Column(String(3))
    current_balance = Column(Float)
    available_balance = Column(Float)
    provider = Column(String(255))
    last_sync = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="accounts")
    transactions = relationship("Transaction", back_populates="account")

class Transaction(db.Model):
    __tablename__ = 'transactions'

    id = Column(Integer, primary_key=True)
    account_id = Column(Integer, ForeignKey('bank_accounts.id'))
    transaction_id = Column(String(255), unique=True)
    amount = Column(Float)
    currency = Column(String(3))
    description = Column(String(255))
    transaction_type = Column(String(50))
    merchant_name = Column(String(255))
    merchant_category = Column(String(255))
    timestamp = Column(DateTime)
    running_balance = Column(Float)
    transaction_metadata = Column(JSON)
    
    account = relationship("BankAccount", back_populates="transactions") 