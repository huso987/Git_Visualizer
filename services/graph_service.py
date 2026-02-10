from fastapi.templating import Jinja2Templates

templates = Jinja2Templates(directory="app/templates")

class GraphService:
    def render_home(self, request):
        return templates.TemplateResponse("index.html", {"request": request})
