from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/story-game")
async def handle_get():
    return {"message": "Hello Вася"}

@app.post("/story-game")
async def create_hero(content:Request):
    data = await content.json()
    print(data)

    return "content"