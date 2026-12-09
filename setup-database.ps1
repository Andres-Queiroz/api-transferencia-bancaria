# Script para configurar o banco de dados PostgreSQL
Write-Host "=== Configuração do Banco de Dados ===" -ForegroundColor Green
Write-Host ""

# Verificar se o PostgreSQL está instalado
Write-Host "Verificando PostgreSQL..." -ForegroundColor Cyan
$pgIsReady = Get-Service -Name "postgresql*" -ErrorAction SilentlyContinue

if (-not $pgIsReady) {
    Write-Host "❌ PostgreSQL não encontrado." -ForegroundColor Red
    Write-Host "Por favor, instale o PostgreSQL em:" -ForegroundColor Yellow
    Write-Host "https://www.postgresql.org/download/" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Após instalar, execute este script novamente." -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ PostgreSQL encontrado" -ForegroundColor Green
Write-Host ""

# Criar banco de dados
$dbName = "banking"
Write-Host "Criando banco de dados '$dbName'..." -ForegroundColor Cyan

# Tenta criar o banco
& psql -U postgres -c "CREATE DATABASE $dbName;" 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Banco de dados '$dbName' criado com sucesso" -ForegroundColor Green
} else {
    Write-Host "⚠ Banco de dados '$dbName' já existe ou erro ao criar" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== Próximos Passos ===" -ForegroundColor Green
Write-Host "1. Crie um arquivo .env na raiz do projeto" -ForegroundColor Cyan
Write-Host "2. Adicione as seguintes variáveis:" -ForegroundColor Cyan
Write-Host "   DATABASE_URL=postgresql://postgres:suasenha@localhost:5432/banking" -ForegroundColor Gray
Write-Host "   JWT_SECRET=seu-segredo-super-secreto-aqui" -ForegroundColor Gray
Write-Host "   JWT_EXPIRATION=1h" -ForegroundColor Gray
Write-Host "   NODE_ENV=development" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Execute: npm start" -ForegroundColor Cyan
Write-Host ""
Write-Host "Banco de dados configurado!" -ForegroundColor Green
