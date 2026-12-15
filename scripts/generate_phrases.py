# ============================================================
# Скрипт генерации данных для «Кизамия Бюро Абсурдных Документов».
# Создаёт data/phrases.json — справочник формулировок.
# Запуск: python3 scripts/generate_phrases.py
# ============================================================

import json
import os
from datetime import date

DEPARTMENTS = [
    "Отдел бытовой негодований",
    "Отдел непреодолимых обстоятельств",
    "Канцелярия Его Пушности",
    "Бюро технических отговорок",
    "Управление справедливости (упразднено)",
]

SEALS = [
    "ОТДЕЛ БЫТОВОЙ НЕГОДОВАНИЙ",
    "ОТДЕЛ НЕПРЕОДОЛИМЫХ ОБСТОЯТЕЛЬСТВ",
    "ПЕЧАТЬ (МОКРАЯ, ЛАПА)",
    "ЗАРЕГИСТРИРОВАНО И ЗАБЫТО",
    "РАССМОТРЕНО. СОЖАЛЕЕМ.",
]

def main():
    data = {
        "generated_at": date.today().isoformat(),
        "departments": DEPARTMENTS,
        "seals": SEALS,
        "meta": {
            "legal_force": "нулевая",
            "aesthetic_value": "максимальная",
            "review_deadline": "999 дней с момента прочтения",
        },
    }
    os.makedirs("data", exist_ok=True)
    path = os.path.join("data", "phrases.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Готово: {path} — бюро официально открыто.")

if __name__ == "__main__":
    main()
