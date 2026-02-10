import os
from dotenv import load_dotenv


load_dotenv()


class Settings:
    PROJECT_NAME: str = "Git Graph Creator"
    GITHUB_API_BASE: str = "https://api.github.com/repos"
    GITHUB_TOKEN: str | None = os.getenv("GITHUB_TOKEN")


settings = Settings()