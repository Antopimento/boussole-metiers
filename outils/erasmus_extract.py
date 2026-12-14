# Extrait des fichiers officiels « Erasmus+ mobility data » (KA1) les séjours des apprenants partis de France.
# À lancer dans le dossier qui contient les fichiers ka1_AAAA.xlsx ; produit fr_learners.csv pour outils/build_erasmus.py.
# Changer la liste des années ci-dessous à chaque mise à jour. Nécessite : pip install openpyxl
import openpyxl, csv, sys, collections
out=open('fr_learners.csv','w',newline='',encoding='utf8'); w=csv.writer(out)
acts=collections.Counter()
for f in ['ka1_2024.xlsx','ka1_2023.xlsx','ka1_2022.xlsx']:
    wb=openpyxl.load_workbook(f,read_only=True)
    for ws in wb.worksheets:
        head=None
        for r in ws.iter_rows(values_only=True):
            if head is None:
                if r and r[0]=='Academic Year': head=r
                continue
            if not r or not r[12] or not str(r[12]).startswith('FR'): continue
            if r[9]!='LEARNERS': continue
            acts[(r[4],r[3])]+=1
            w.writerow([f[4:8],r[0],r[2],r[3],r[4],r[5],r[7],r[13],r[14],r[15],r[16],r[17],r[18]])
    print(f,'ok',flush=True)
for k,v in acts.most_common(40): print(v,k)
