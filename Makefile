# Кизамиа Бюро Абсурдных Документов — команды сборки и запуска

.PHONY: start generate clean

# Запустить сайт локально: http://localhost:8000
start:
	python3 -m http.server 8000

# Сгенерировать справочник формулировок
generate:
	python3 scripts/generate_phrases.py

# Убрать сгенерированные данные
clean:
	rm -rf data
