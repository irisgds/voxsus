# =============================================================================
# SCRIPT PARA SUBIR O VOXSUS NO GITHUB
# Execute este arquivo no terminal do VS Code (PowerShell)
# =============================================================================

Write-Host "=== VOXSUS - Subindo para o GitHub ===" -ForegroundColor Cyan

# 1. Entrar na pasta do projeto
$projeto = "C:\Users\irish\.cline\data\workspaces\chat\voxsus"
Set-Location $projeto
Write-Host "Pasta: $projeto" -ForegroundColor Green

# 2. Inicializar git
Write-Host "Inicializando git..." -ForegroundColor Yellow
git init

# 3. Configurar usuario e email (altere se necessario)
git config user.name "iriscgds"
git config user.email "iriscgds@gmail.com"
Write-Host "Configuracao de usuario feita." -ForegroundColor Green

# 4. Adicionar arquivos
git add .
Write-Host "Arquivos adicionados." -ForegroundColor Green

# 5. Commit
git commit -m "feat: versao inicial do VOXSUS - MVP hackathon"
Write-Host "Commit realizado." -ForegroundColor Green

# 6. Conectar com o GitHub (ALGUEM: substitua SEUUSUARIO pelo seu usuario)
Write-Host "ATENCAO: Substitua SEUUSUARIO pelo seu usuario do GitHub no comando abaixo!" -ForegroundColor Red
git remote add origin https://github.com/SEUUSUARIO/voxsus.git

# 7. Branch main
git branch -M main

# 8. Enviar para o GitHub
Write-Host "Enviando para o GitHub... (pode pedir usuario e token)" -ForegroundColor Yellow
git push -u origin main

Write-Host "=== Concluido! Verifique seu repositorio no GitHub ===" -ForegroundColor Cyan