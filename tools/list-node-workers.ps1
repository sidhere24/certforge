# The command lines of every running node process.
# wmic was removed from Windows 11, so this is the reliable way to see whether
# a build is in progress.
Get-CimInstance Win32_Process -Filter "Name='node.exe'" |
  ForEach-Object { "$($_.ProcessId)`t$($_.CommandLine)" }
