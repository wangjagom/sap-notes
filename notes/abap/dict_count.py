# 사전 항목 수: dict-src.html의 D + dict_add/*.js가 더하는 항목을 node로 세요.
# 홈(notes/home/build.py)과 수업 노트(notes/abap/build.py)의 "키워드 N개" 문구에 써요.
import os, glob, subprocess
B = os.path.dirname(os.path.abspath(__file__)) + '/'


def dict_count():
    src = open(B + 'dict-src.html', encoding='utf-8').read()
    code = src[src.index('const CATS'): src.index('// ---------- 데이터 준비')]
    code += ''.join('\n' + open(f, encoding='utf-8').read() for f in sorted(glob.glob(B + 'dict_add/*.js')))
    code += '\nprocess.stdout.write(String(D.length));\n'
    return int(subprocess.run(['node', '-'], input=code, capture_output=True, text=True, check=True).stdout)


if __name__ == '__main__':
    print(dict_count())
