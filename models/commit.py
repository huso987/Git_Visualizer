from pydantic import BaseModel
from typing import Optional


class Commit(BaseModel):
    sha: str
    author: Optional[str]
    message: str