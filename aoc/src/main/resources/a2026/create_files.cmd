@echo off
setlocal EnableDelayedExpansion

for /l %%i in (1, 1, 12) do (
    set "num=00%%i"
    set "num=!num:~-2!"
    set "filename=!num!-inputa.txt"

    if not exist !filename! (
        type nul > !filename!
    ) else (
        echo Le fichier !filename! existe deja.
    )
	
	set "filename=!num!-input.txt"

    if not exist !filename! (
        type nul > !filename!
    ) else (
        echo Le fichier !filename! existe deja.
    )

)

echo done.
pause