from fastapi import APIRouter


router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login")
def login():
    return {"message": "login placeholder"}

@router.post("/signup")
def signup():
    return {"message": "signup placeholder"}

@router.post("/logout")
def logout():
    return {"message": "logout placeholder"}



