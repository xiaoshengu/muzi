# server/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

# 加载环境变量
load_dotenv()

app = FastAPI(title='App Backend', version='1.0.0')

# 解决跨域（开发环境允许前端地址）
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],  # 前端开发服务地址
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

# 测试接口
@app.get('/api/hello')
async def hello():
    return {'message': 'Hello from FastAPI backend!'}
