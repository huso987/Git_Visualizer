import requests

class GitHubService:
    def get_commits(self, repo_url: str):
        owner, repo = repo_url.replace("https://github.com/", "").split("/")
        url = f"https://api.github.com/repos/{owner}/{repo}/commits"

        res = requests.get(url)
        res.raise_for_status()
        data = res.json()

        nodes = []
        edges = []
        commit_map = {}

        for commit in data:
            sha = commit["sha"]
            parent = commit["parents"][0]["sha"] if commit["parents"] else None

            commit_map[sha] = {
                "message": commit["commit"]["message"],
                "author": commit["commit"]["author"]["name"],
                "date": commit["commit"]["author"]["date"]
            }

            nodes.append(sha)

            if parent:
                edges.append([sha, parent])

        return {
            "nodes": nodes,
            "edges": edges,
            "commits": commit_map
        }
