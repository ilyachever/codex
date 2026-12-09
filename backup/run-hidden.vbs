Option Explicit

Dim args, shell, command, quote
Set args = WScript.Arguments
If args.Count <> 3 Then WScript.Quit 2

quote = Chr(34)
command = quote & args(0) & quote & " " & quote & args(1) & quote & " " & quote & args(2) & quote
Set shell = CreateObject("WScript.Shell")
WScript.Quit shell.Run(command, 0, True)
