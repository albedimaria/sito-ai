"""Genera public/esempi/vendite-esempio.xlsx, il file di prova della lezione su Excel.

Dati inventati di un negozio di articoli da cartoleria, gennaio-marzo. Il file contiene
apposta due errori da far trovare a Claude:
  1. nel foglio Riepilogo il totale di marzo somma un intervallo che si ferma prima
     della fine delle righe di marzo;
  2. nella colonna Margine % una riga ha prezzo 0 e dà #DIV/0!.
Si rigenera con: python tools/esempio-excel.py (serve openpyxl).
"""
import random
from datetime import date
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font
from openpyxl.utils import get_column_letter

random.seed(7)
PRODOTTI = [
    ("Quaderno A4", "Carta", 3.50, 1.40),
    ("Penna gel", "Scrittura", 1.80, 0.60),
    ("Evidenziatore", "Scrittura", 1.50, 0.55),
    ("Agenda 2027", "Carta", 14.00, 6.20),
    ("Zaino", "Scuola", 39.00, 18.50),
    ("Astuccio", "Scuola", 12.00, 4.80),
    ("Risma A4", "Carta", 5.90, 3.10),
]

wb = Workbook()
v = wb.active
v.title = "Vendite"
v.append(["Data", "Prodotto", "Categoria", "Quantità", "Prezzo", "Costo", "Totale", "Margine %"])
for c in v[1]:
    c.font = Font(bold=True)

righe = []
for mese in (1, 2, 3):
    for _ in range(14):
        p = random.choice(PRODOTTI)
        righe.append((date(2026, mese, random.randint(1, 28)), *p))
righe.sort(key=lambda r: r[0])

# errore 2: un omaggio registrato a prezzo 0
i_omaggio = 30
nome, cat, _, costo = PRODOTTI[1]
righe[i_omaggio] = (righe[i_omaggio][0], nome, cat, 0.0, costo)

for i, (d, nome, cat, prezzo, costo) in enumerate(righe, start=2):
    q = random.randint(1, 12)
    v.append([d, nome, cat, q, prezzo, costo, f"=D{i}*E{i}", f"=(E{i}-F{i})/E{i}"])
    v[f"A{i}"].number_format = "DD/MM/YYYY"
    for col in "EFG":
        v[f"{col}{i}"].number_format = "#,##0.00 €"
    v[f"H{i}"].number_format = "0%"
ultima = len(righe) + 1
for col, w in zip("ABCDEFGH", (12, 16, 12, 10, 11, 11, 12, 11)):
    v.column_dimensions[col].width = w

# righe per mese
inizio = {}
fine = {}
for i, r in enumerate(righe, start=2):
    m = r[0].month
    inizio.setdefault(m, i)
    fine[m] = i

r = wb.create_sheet("Riepilogo")
r.append(["Mese", "Incasso", "Pezzi venduti"])
for c in r[1]:
    c.font = Font(bold=True)
nomi = {1: "Gennaio", 2: "Febbraio", 3: "Marzo"}
for k, m in enumerate((1, 2, 3), start=2):
    a, b = inizio[m], fine[m]
    if m == 3:
        b -= 4  # errore 1: l'intervallo si ferma quattro righe prima
    r.append([nomi[m], f"=SUM(Vendite!G{a}:G{b})", f"=SUM(Vendite!D{a}:D{b})"])
    r[f"B{k}"].number_format = "#,##0.00 €"
r.append(["Totale", "=SUM(B2:B4)", "=SUM(C2:C4)"])
r["A5"].font = Font(bold=True)
r["B5"].number_format = "#,##0.00 €"
r.column_dimensions["A"].width = 12
r.column_dimensions["B"].width = 14
r.column_dimensions["C"].width = 14

out = Path(__file__).resolve().parent.parent / "public" / "esempi" / "vendite-esempio.xlsx"
wb.save(out)
print(out, "righe", len(righe), "marzo", inizio[3], fine[3], "omaggio riga", i_omaggio + 2)
