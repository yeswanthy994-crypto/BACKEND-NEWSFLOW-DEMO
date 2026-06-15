import os

import uvicorn
from dotenv import load_dotenv

load_dotenv()

if __name__ == "__main__":
    port = int(os.getenv("GATEWAY_PORT", "8000"))
    uvicorn.run("main:app", host="localhost", port=8000, reload=True)
