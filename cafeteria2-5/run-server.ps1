#!/usr/bin/env pwsh
<#
Script mínimo para arrancar el servidor PHP integrado desde PowerShell
Uso: ./run-server.ps1 [port]
#>
param([int]$port = 8001)

Set-Location $PSScriptRoot
Write-Output "Starting PHP dev server at http://localhost:$port (root: $PSScriptRoot)"
Start-Process -FilePath php -ArgumentList '-S',"localhost:$port" -WorkingDirectory $PSScriptRoot -NoNewWindow -WindowStyle Hidden -PassThru

Write-Output "Server started. Use Ctrl-C in the terminal where you launched this script to stop it, or stop the php process." 
