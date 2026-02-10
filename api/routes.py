from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse, JSONResponse
from app.services.github_service import GitHubService
from app.services.graph_service import GraphService

router = APIRouter()

github_service = GitHubService()
graph_service = GraphService()

@router.get("/", response_class=HTMLResponse)
def home(request: Request):
    return graph_service.render_home(request)

@router.post("/generate")
def generate_graph(repo_url: str):
    graph_data = github_service.get_commits(repo_url)
    return JSONResponse(graph_data)
