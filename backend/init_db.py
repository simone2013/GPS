from database import engine, Base, SessionLocal
from models.user import User
from auth import get_password_hash

# Criar as tabelas
Base.metadata.create_all(bind=engine)

def init_db():
    db = SessionLocal()
    
    # Verificar se já existe o admin
    admin = db.query(User).filter(User.email == "admin@gps.com").first()
    if not admin:
        new_admin = User(
            email="admin@gps.com",
            hashed_password=get_password_hash("admin123"),
            role="admin"
        )
        db.add(new_admin)
        db.commit()
        print("Usuário admin criado com sucesso!")
    else:
        print("Usuário admin já existe.")
        
    db.close()

if __name__ == "__main__":
    init_db()
