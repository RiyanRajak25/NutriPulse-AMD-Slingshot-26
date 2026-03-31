import docx
import os

files = ['NutriPulse_MASTER_PRD.docx', 'project instructions.docx']
out_path = 'output.txt'

with open(out_path, 'w', encoding='utf-8') as f:
    for file in files:
        if os.path.exists(file):
            f.write(f"--- {file} ---\n")
            try:
                doc = docx.Document(file)
                for para in doc.paragraphs:
                    f.write(para.text + "\n")
            except Exception as e:
                f.write(f"Error reading {file}: {e}\n")
            f.write("\n" + "="*50 + "\n\n")
        else:
            f.write(f"--- File not found: {file} ---\n\n")
