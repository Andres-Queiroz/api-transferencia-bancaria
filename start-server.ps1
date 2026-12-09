# Script para iniciar o servidor
Write-Host "Starting API de Transferências Bancárias..." -ForegroundColor Green
Write-Host "Environment: Development" -ForegroundColor Yellow
Write-Host "Port: 3000" -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

node dist/server.js
