# Test the running server endpoints

Write-Host "Testing server endpoints..." -ForegroundColor Cyan

# Test root endpoint
Write-Host "`n1. Testing GET /" -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001" -UseBasicParsing
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host "Response: $($response.Content)" -ForegroundColor Green
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}

# Test register endpoint
Write-Host "`n2. Testing POST /auth/register" -ForegroundColor Yellow
$registerBody = @{
    username = "testuser"
    password = "testpass123"
    email = "test@example.com"
    age = "25"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001/auth/register" -Method POST -Body $registerBody -ContentType "application/json" -UseBasicParsing
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host "Response: $($response.Content)" -ForegroundColor Green
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
}

# Test login endpoint
Write-Host "`n3. Testing POST /auth/login" -ForegroundColor Yellow
$loginBody = @{
    username = "testuser"
    password = "testpass123"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3001/auth/login" -Method POST -Body $loginBody -ContentType "application/json" -UseBasicParsing
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
    Write-Host "Response: $($response.Content)" -ForegroundColor Green
    
    # Extract token for next request
    $token = ($response.Content | ConvertFrom-Json).access_token
    
    # Test protected endpoint
    Write-Host "`n4. Testing GET /auth/profile (protected)" -ForegroundColor Yellow
    try {
        $headers = @{
            "Authorization" = "Bearer $token"
        }
        $profileResponse = Invoke-WebRequest -Uri "http://localhost:3001/auth/profile" -Headers $headers -UseBasicParsing
        Write-Host "Status: $($profileResponse.StatusCode)" -ForegroundColor Green
        Write-Host "Response: $($profileResponse.Content)" -ForegroundColor Green
    } catch {
        Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
        if ($_.ErrorDetails) {
            Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
        }
    }
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    if ($_.ErrorDetails) {
        Write-Host "Details: $($_.ErrorDetails.Message)" -ForegroundColor Red
    }
}

Write-Host "`nServer testing complete!" -ForegroundColor Cyan
