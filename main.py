from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from app.api.routes import router


app = FastAPI(title="Git Graph Creator")


app.mount("/static", StaticFiles(directory="app/static"), name="static")
app.include_router(router)


templates = Jinja2Templates(directory="app/templates")