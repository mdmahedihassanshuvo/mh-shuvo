"""Windows-friendly local launcher: python dev.py --setup, then python dev.py."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time
import venv

ROOT = Path(__file__).resolve().parent
BACKEND = ROOT / 'backend'
FRONTEND = ROOT / 'frontend'
PYTHON = BACKEND / 'venv' / ('Scripts/python.exe' if os.name == 'nt' else 'bin/python')


def node_command():
    node = shutil.which('node')
    if not node:
        candidates = sorted((ROOT / '.tools').glob('node-*-win-x64/node.exe'))
        if candidates:
            node = str(candidates[-1])
    if not node:
        raise RuntimeError('Install Node.js 22.12+ and reopen your terminal, then run this command again.')
    npm = Path(node).parent / 'node_modules/npm/bin/npm-cli.js'
    if npm.exists():
        return [node, str(npm)]
    npm_bin = shutil.which('npm.cmd' if os.name == 'nt' else 'npm')
    if not npm_bin:
        raise RuntimeError('npm was not found. Reinstall Node.js with npm included.')
    return [npm_bin]


def run(args, cwd=ROOT, env=None):
    subprocess.run([str(a) for a in args], cwd=cwd, env=env, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--setup', action='store_true', help='Install dependencies, migrate, and build the site.')
    parser.add_argument('--backend-only', action='store_true', help='Serve the built site with Django only.')
    options = parser.parse_args()
    npm = node_command() if options.setup or not options.backend_only else None
    env = os.environ.copy()
    if npm and Path(npm[0]).is_absolute():
        env['PATH'] = str(Path(npm[0]).parent) + os.pathsep + env.get('PATH', '')
    if options.setup:
        if not PYTHON.exists():
            venv.create(BACKEND / 'venv', with_pip=True)
        run([PYTHON, '-m', 'pip', 'install', '-r', BACKEND / 'requirements.txt'])
        run([PYTHON, 'manage.py', 'migrate'], BACKEND)
        run(npm + ['ci'], FRONTEND, env)
        run(npm + ['run', 'build'], FRONTEND, env)
        print('Setup complete. Run: python dev.py', flush=True)
        return
    if not PYTHON.exists():
        raise RuntimeError('Run python dev.py --setup first.')
    processes = []
    try:
        processes.append(subprocess.Popen([str(PYTHON), 'manage.py', 'runserver', '127.0.0.1:8000', '--noreload'], cwd=BACKEND))
        if not options.backend_only:
            processes.append(subprocess.Popen(npm + ['run', 'dev', '--', '--host', '127.0.0.1'], cwd=FRONTEND, env=env))
        print('Portfolio: http://127.0.0.1:' + ('8000' if options.backend_only else '5173') + ' | Ctrl+C to stop', flush=True)
        while all(p.poll() is None for p in processes):
            time.sleep(.5)
        if any(p.returncode for p in processes if p.poll() is not None):
            raise RuntimeError('A server stopped. Read its error above; check dependencies and ports 8000/5173.')
    except KeyboardInterrupt:
        print('\nStopping servers...')
    finally:
        for process in processes:
            if process.poll() is None:
                process.terminate()
        for process in processes:
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                process.kill()


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, subprocess.CalledProcessError) as error:
        print(f'Error: {error}', file=sys.stderr)
        sys.exit(1)
