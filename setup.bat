@echo off
echo 🧠 Knowledge Hub - Setup Script
echo ================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not installed. Please install Docker first.
    exit /b 1
)

docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed
echo.

REM Check if .env exists
if not exist .env (
    echo 📝 Creating .env file from .env.example...
    copy .env.example .env
    echo ✅ .env file created
    echo.
    echo ⚠️  Please edit .env file and add your API keys:
    echo    - Set LLM_PROVIDER (openai, gemini, or mock^)
    echo    - Add OPENAI_API_KEY or GEMINI_API_KEY
    echo.
    pause
) else (
    echo ✅ .env file already exists
)

echo.
echo 🚀 Starting Docker containers...
docker-compose up --build -d

echo.
echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

echo.
echo ✅ Setup complete!
echo.
echo 📍 Access the application:
echo    Frontend: http://localhost:5173
echo    Backend API: http://localhost:5000
echo    MongoDB: mongodb://localhost:27017
echo.
echo 📚 Next steps:
echo    1. Open http://localhost:5173 in your browser
echo    2. Register a new account
echo    3. Start creating articles!
echo.
echo 🛠️  Useful commands:
echo    View logs: docker-compose logs -f
echo    Stop services: docker-compose down
echo    Restart: docker-compose restart
echo.
pause
