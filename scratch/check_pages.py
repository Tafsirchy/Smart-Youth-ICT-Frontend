import os, glob

base_dir = r'd:\SYICT\syict-frontend\src\app\[locale]\(marketing)\services'
for item in os.listdir(base_dir):
    p = os.path.join(base_dir, item, 'page.jsx')
    if os.path.exists(p):
        with open(p, 'r', encoding='utf-8') as f:
            txt = f.read()
        fetch_lines = [line.strip() for line in txt.split('\n') if 'fetchServer' in line]
        client_lines = [line.strip() for line in txt.split('\n') if '<' in line and 'Client' in line]
        print(f"{item.ljust(18)} -> fetch: {fetch_lines[:1]} | render: {client_lines[:1]}")
