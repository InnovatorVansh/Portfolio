import subprocess
import traceback

def run(cmd):
    try:
        return subprocess.check_output(cmd, stderr=subprocess.STDOUT).decode('utf-8', 'ignore')
    except Exception as e:
        return f"Error: {e}\n{traceback.format_exc()}"

with open("git_remote_info.txt", "w", encoding="utf-8") as f:
    f.write("--- REMOTE ---\n")
    f.write(run(["git", "remote", "-v"]))
    f.write("\n--- FETCH ---\n")
    f.write(run(["git", "fetch", "--all"]))
    f.write("\n--- BRANCHES ---\n")
    f.write(run(["git", "branch", "-a"]))
    f.write("\n--- LOG --ALL ---\n")
    f.write(run(["git", "log", "--all", "--oneline"]))
