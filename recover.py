import json

log_path = r'C:\Users\vashi\.gemini\antigravity-ide\brain\2162c193-f1f3-425e-875c-c1a983f24199\.system_generated\logs\transcript_full.jsonl'

with open(log_path, 'r', encoding='utf-8') as f:
    lines = f.readlines()

app_code = ""
qc_code = ""

for line in lines:
    data = json.loads(line)
    
    # Check tool responses for view_file
    if data.get('type') == 'TOOL_RESPONSE':
        content = data.get('content', '')
        if 'function App() {' in content and 'className="fixed inset-0 bg-black' not in content:
            app_code = content
        if 'const QuantumCore =' in content and '<div className="absolute top-[15%] left-[20%]' in content:
            qc_code = content

with open(r'd:\DAX\app_orig.txt', 'w', encoding='utf-8') as f:
    f.write(app_code)

with open(r'd:\DAX\qc_orig.txt', 'w', encoding='utf-8') as f:
    f.write(qc_code)

print(f"App len: {len(app_code)}, QC len: {len(qc_code)}")
