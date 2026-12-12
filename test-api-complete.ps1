# Teste manual demonstrativo da API. Requer API ativa, banco criado e schema aplicado.
$ErrorActionPreference = "Stop"
$baseUrl = "http://localhost:3000"
$sourceAccount = "conta-demo-001"
$destinationAccount = "conta-demo-002"

Write-Host "=== Teste Completo da API ===" -ForegroundColor Green

# Token local de demonstração (não usar em produção).
$token = (& npx ts-node -e "import { generateToken } from './src/middleware/jwt'; console.log(generateToken('demo-user', 'demo@example.com'))").Trim()
$headers = @{ Authorization = "Bearer $token" }

$response = Invoke-RestMethod -Uri "$baseUrl/health" -Method Get
Write-Host "[OK] Health check: $($response.status)" -ForegroundColor Green

# Consulta saldo protegido
$balanceBefore = Invoke-RestMethod -Uri "$baseUrl/accounts/$sourceAccount/balance" -Method Get -Headers $headers
Write-Host "[OK] Saldo antes: R$ $($balanceBefore.balance)" -ForegroundColor Green

# Transferência pequena entre as contas fictícias semeadas no schema.
$payload = @{
  account_from = $sourceAccount
  account_to = $destinationAccount
  amount = 1.00
} | ConvertTo-Json
$transfer = Invoke-RestMethod -Uri "$baseUrl/transfers" -Method Post -Headers $headers -ContentType "application/json" -Body $payload
Write-Host "[OK] Transferência criada: $($transfer.transfer.id)" -ForegroundColor Green

$balanceAfter = Invoke-RestMethod -Uri "$baseUrl/accounts/$sourceAccount/balance" -Method Get -Headers $headers
Write-Host "[OK] Saldo depois: R$ $($balanceAfter.balance)" -ForegroundColor Green

Write-Host "=== Teste manual concluído ===" -ForegroundColor Green
