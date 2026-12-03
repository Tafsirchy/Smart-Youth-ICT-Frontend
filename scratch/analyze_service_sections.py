import os, re

base_dir = r'd:\SYICT\syict-frontend\src\components\marketing\services'
for f in sorted(os.listdir(base_dir)):
    if f.endswith('Client.jsx') and f != 'ServicesDirectoryClient.jsx':
        path = os.path.join(base_dir, f)
        with open(path, 'r', encoding='utf-8') as file:
            txt = file.read()
        
        # Find comments marking sections
        comments = re.findall(r'/\*+([\s\S]*?)\*+/', txt)
        section_names = []
        for c in comments:
            clean = c.replace('─', '').replace('â', '').replace('”', '').strip()
            if clean and len(clean) < 60 and not clean.startswith('eslint') and not clean.startswith('Background') and not 'use client' in clean:
                section_names.append(clean)
        print(f"{f.ljust(26)} ({len(txt.splitlines())} lines):")
        for s in section_names:
            print(f"   • {s}")
        print()
