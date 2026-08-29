import json

log_path = r'C:\Users\vashi\.gemini\antigravity-ide\brain\2162c193-f1f3-425e-875c-c1a983f24199\.system_generated\logs\transcript_full.jsonl'

app_jsx = ""
qc_jsx = ""

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
            if data.get('type') == 'TOOL_RESPONSE':
                content = data.get('content', '')
                if 'function App() {' in content and 'SciFiPanel' in content:
                    if not app_jsx:
                        app_jsx = content
                
                if 'const QuantumCore' in content and 'Q.ENTANGLEMENT' in content:
                    if not qc_jsx:
                        qc_jsx = content
        except Exception as e:
            pass

with open(r'd:\DAX\app_orig.txt', 'w', encoding='utf-8') as f:
    f.write(app_jsx)

with open(r'd:\DAX\qc_orig.txt', 'w', encoding='utf-8') as f:
    f.write(qc_jsx)

print(f"App len: {len(app_jsx)}, QC len: {len(qc_jsx)}")
