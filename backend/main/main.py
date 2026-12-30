from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

import json

# Для нормальных ссылок на файлы
from pathlib import Path

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class Controller:
    '''Контролирует файлы, которые сохраняются через json.'''
    
    def __init__(self):
        '''Готовится к работе с сохранением

        Обновляет данные программы по файлу через update_file.
        Путь к файлу с сохранением получает из main через data_source.
        '''

        self.BASE = Path(__file__).resolve().parent
        print(self.BASE)
        self.update_data()

    def get_data(self, key=None):
        '''Возвращает данные из словаря по ключу или весь словарь, если ключ не задан.'''

        if key:
            return self.dannie.get(key, {})
        return dict(self.dannie)

    def save_data(self, key, data):
        '''Сохраняет данные по ключу.'''

        self.dannie[key] = data
        self.update_file()

    def update_data(self):
        '''Обновляет данные программы по файлу.'''
        
        with open(self.get_json_path(), "r", encoding="utf-8") as f:
            self.dannie = json.load(f)

    def update_file(self):
        '''Обновляет файл по данным программы.'''
        
        with open(self.get_json_path(), "w", encoding="utf-8") as f:
            json.dump(self.dannie, f, ensure_ascii=False, indent=4)

    def get_json_path(self):
        '''Возвращает путь к файлу с сохранением'''

        return self.BASE / "save.json"

control = Controller()

class Hero(BaseModel):
    name: str
    health: int = 0
    power: int = 0
    abilities: list[str] = []

@app.get("/story-game") 
async def handle_get():
    return control.get_data("heroes")

@app.post("/story-game")
async def create_hero(content:Hero):
    control.update_data()

    heroes = control.get_data('heroes')
    if heroes == {}:
        heroes = []
    heroes.append(content.model_dump())
    control.save_data('heroes', heroes)

    return '<Saved successfully>'