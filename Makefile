.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1725 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1725 demo
grafico:
	./bin/ara1725 grafico assets/grafico.svg
serve:
	./bin/ara1725 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1725 grafico /tmp/ara1725-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1725-grafico-check.svg
	./bin/ara1725 demo > /dev/null
	./bin/ara1725 analyze exemplo/pontos.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
