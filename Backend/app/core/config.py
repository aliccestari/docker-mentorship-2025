from dotenv import load_dotenv
from pydantic_settings import BaseSettings

load_dotenv()

class Config(BaseSettings):
    app_name: str = 'Docker Learning Backend'
    debug: bool = False
    port: int = 8000
    
    # PostgreSQL Database configuration
    db_host: str = "mentoring-db" # using DNS to access the database container
    db_port: int = 5432
    db_user: str = ""
    db_password: str = ""
    db_name: str = "mentoring_db"

    @property
    def db_url(self) -> str:
        """Generate PostgreSQL connection URL."""
        return f"postgresql://{self.db_user}:{self.db_password}@{self.db_host}:{self.db_port}/{self.db_name}"

config = Config()