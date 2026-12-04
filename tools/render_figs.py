# 사용: python3 tools/render_figs.py figs_b2   → /tmp/figs_b2/*.png (좁은 그림 n, 넓은 그림 w)
import sys, os, re, subprocess, importlib.util
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sap_figures as m
name = sys.argv[1]
spec = importlib.util.spec_from_file_location(name, os.path.join(os.path.dirname(__file__), name + '.py'))
mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
out = f'/tmp/{name}'; os.makedirs(out, exist_ok=True)
for k, (svg, cap) in m._both(mod.build).items():
    for i, part in enumerate(re.findall(r'<svg.*?</svg>', svg, re.S)):
        p = f'{out}/{k}_{i}.png'
        subprocess.run(['rsvg-convert', '-z', '1.5', '-o', p, '/dev/stdin'], input=part.encode(), check=True)
        print(p)
