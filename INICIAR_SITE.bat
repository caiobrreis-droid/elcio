@echo off
echo ========================================================
echo Iniciando o servidor do site Elcio Ajuda...
echo ========================================================
echo.
echo O site vai abrir automaticamente no seu navegador em alguns segundos.
echo (Para fechar o servidor depois, basta fechar esta janela preta)
echo.

start http://localhost:3000
npm run dev
