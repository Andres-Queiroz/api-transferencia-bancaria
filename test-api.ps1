# Test script for API
Write-Host "Testing API de Transferências Bancárias..." -ForegroundColor Green
Write-Host ""

# Test health endpoint
Write-Host "Testing /health endpoint..." -ForegroundColor Cyan
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3000/health" -Method Get -UseBasicParsing
    Write-Host "✓ Health check passed" -ForegroundColor Green
    Write-Host "Response: $($response | ConvertTo-Json)" -ForegroundColor Gray
} catch {
    Write-Host "✗ Health check failed: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "Server is running! Ready for testing." -ForegroundColor Green
Write-Host "Use Postman or curl to test the endpoints." -ForegroundColor Yellow
