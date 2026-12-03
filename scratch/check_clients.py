import os, re

base_dir = r'd:\SYICT\syict-frontend\src\components\marketing\services'
for f in os.listdir(base_dir):
    if f.endswith('Client.jsx') and f != 'ServiceTechnicalSpecsSection.jsx':
        path = os.path.join(base_dir, f)
        with open(path, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Check if ServiceTechnicalSpecsSection is imported and used
        has_import = 'ServiceTechnicalSpecsSection' in content
        specs_match = re.search(r'<ServiceTechnicalSpecsSection([\s\S]*?)/>', content)
        if specs_match:
            props = [p.strip() for p in specs_match.group(1).strip().split('\n') if '=' in p]
            print(f"{f.ljust(28)}: OK ({len(props)} props)")
        else:
            print(f"{f.ljust(28)}: MISSING ServiceTechnicalSpecsSection")
