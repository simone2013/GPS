from fastapi import APIRouter, Depends, HTTPException, status, Response, Request
from fastapi.security import OAuth2PasswordRequestForm
from jose import jwt, JWTError
from schemas.auth import Token
from auth import (
    verify_password, create_access_token, create_refresh_token, 
    ACCESS_TOKEN_EXPIRE_MINUTES, REFRESH_TOKEN_EXPIRE_DAYS,
    SECRET_KEY, ALGORITHM
)
from datetime import timedelta
from sqlalchemy.orm import Session
from database import get_db
from models.user import User as UserModel

router = APIRouter(prefix="/auth", tags=["auth"])

# Removido MOCK_USERS para usar banco de dados

@router.post("/login", response_model=Token)
async def login(response: Response, form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    try:
        user = db.query(UserModel).filter(UserModel.email == form_data.username).first()
        
        if not user:
            raise HTTPException(status_code=401, detail="Email ou senha inválidos")
            
        if not verify_password(form_data.password, user.hashed_password):
            raise HTTPException(status_code=401, detail="Email ou senha inválidos")
            
        # Criar tokens
        access_token = create_access_token(data={"sub": user.email, "role": user.role})
        refresh_token = create_refresh_token(data={"sub": user.email, "role": user.role})
        
        # Configurar cookies HttpOnly
        # IMPORTANTE: secure=False em dev (localhost), deve ser True em produção com HTTPS
        response.set_cookie(
            key="access_token",
            value=access_token,
            httponly=True,
            secure=False, 
            samesite="lax",
            max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60
        )
        
        response.set_cookie(
            key="refresh_token",
            value=refresh_token,
            httponly=True,
            secure=False,
            samesite="lax",
            max_age=REFRESH_TOKEN_EXPIRE_DAYS * 24 * 60 * 60
        )
        
        return {"access_token": access_token, "token_type": "bearer", "role": user.role}
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail="Erro interno no servidor")

@router.post("/refresh", response_model=Token)
async def refresh(request: Request, response: Response):
    refresh_token = request.cookies.get("refresh_token")
    if not refresh_token:
        raise HTTPException(status_code=401, detail="Refresh token ausente")
        
    try:
        payload = jwt.decode(refresh_token, SECRET_KEY, algorithms=[ALGORITHM])
        if payload.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Token inválido")
            
        username = payload.get("sub")
        role = payload.get("role")
        
        if not username:
            raise HTTPException(status_code=401, detail="Token inválido")
            
        new_access_token = create_access_token(data={"sub": username, "role": role})
        
        response.set_cookie(
            key="access_token",
            value=new_access_token,
            httponly=True,
            secure=False,
            samesite="lax",
            max_age=ACCESS_TOKEN_EXPIRE_MINUTES * 60
        )
        
        return {"access_token": new_access_token, "token_type": "bearer", "role": role}
        
    except JWTError:
        raise HTTPException(status_code=401, detail="Refresh token inválido ou expirado")

@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie("access_token")
    response.delete_cookie("refresh_token")
    return {"detail": "Logout com sucesso"}
