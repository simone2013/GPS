import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_login_success():
    response = client.post("/api/auth/login", data={"username": "admin@gps.com", "password": "admin123"})
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.cookies.get("access_token") is not None
    assert response.cookies.get("refresh_token") is not None

def test_login_invalid_email():
    response = client.post("/api/auth/login", data={"username": "wrong@gps.com", "password": "admin123"})
    assert response.status_code == 401
    assert response.json() == {"detail": "Email ou senha inválidos"}

def test_login_invalid_password():
    response = client.post("/api/auth/login", data={"username": "admin@gps.com", "password": "wrongpassword"})
    assert response.status_code == 401
    assert response.json() == {"detail": "Email ou senha inválidos"}

def test_login_missing_fields():
    response = client.post("/api/auth/login", data={"username": "admin@gps.com"})
    assert response.status_code == 422

def test_refresh_token_success():
    login_response = client.post("/api/auth/login", data={"username": "admin@gps.com", "password": "admin123"})
    refresh_cookie = login_response.cookies.get("refresh_token")
    
    response = client.post("/api/auth/refresh", cookies={"refresh_token": refresh_cookie})
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.cookies.get("access_token") is not None

def test_refresh_token_missing():
    response = client.post("/api/auth/refresh")
    assert response.status_code == 401
    assert response.json() == {"detail": "Refresh token ausente"}

def test_refresh_token_invalid():
    response = client.post("/api/auth/refresh", cookies={"refresh_token": "invalid_token_string"})
    assert response.status_code == 401
    assert response.json() == {"detail": "Refresh token inválido ou expirado"}

def test_logout():
    response = client.post("/api/auth/logout")
    assert response.status_code == 200
    assert response.json() == {"detail": "Logout com sucesso"}
    
    set_cookie_headers = []
    for k, v in response.headers.raw:
        if k.decode("utf-8").lower() == "set-cookie":
            set_cookie_headers.append(v.decode("utf-8"))
            
    assert any("access_token" in header and "Max-Age=0" in header for header in set_cookie_headers)
    assert any("refresh_token" in header and "Max-Age=0" in header for header in set_cookie_headers)
