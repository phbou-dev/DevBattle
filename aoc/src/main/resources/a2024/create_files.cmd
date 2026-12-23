@echo off
setlocal EnableDelayedExpansion

for /l %%i in (1, 1, 25) do (
    set "num=00%%i"
    set "num=!num:~-2!"
    set "filename=input!num!.txt"

    if not exist !filename! (
        type nul > !filename!
    ) else (
        echo Le fichier !filename! existe deja.
    )
	
	set "filename=input!num!-sample.txt"

    if not exist !filename! (
        type nul > !filename!
    ) else (
        echo Le fichier !filename! existe deja.
    )

)

echo done.
pause