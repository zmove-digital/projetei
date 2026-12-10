#!/usr/bin/env python3
"""Gera simulador/data/municipios.json a partir das APIs publicas do IBGE.

- Estados/municipios: /api/v1/localidades
- Populacao residente estimada: /api/v3/agregados/6579 (variavel 9324)

O arquivo gerado alimenta a selecao Estado > Cidade do simulador, usada para
estimar o teto do imovel no Minha Casa, Minha Vida pelo porte populacional.

Uso (na raiz do repositorio):
    python scripts/gerar_municipios.py
"""

from __future__ import annotations

import json
import sys
import time
import urllib.request
from datetime import date
from pathlib import Path

BASE = "https://servicodados.ibge.gov.br/api"
SAIDA = Path(__file__).resolve().parent.parent / "simulador" / "data" / "municipios.json"
TENTATIVAS = 4


def buscar_json(url: str):
    ultimo_erro = None
    for tentativa in range(1, TENTATIVAS + 1):
        try:
            req = urllib.request.Request(
                url,
                headers={"User-Agent": "projetei-simulador/1.0 (+https://www.projetei.com)"},
            )
            with urllib.request.urlopen(req, timeout=90) as resposta:
                return json.loads(resposta.read().decode("utf-8"))
        except Exception as erro:  # noqa: BLE001 - queremos repassar o erro final
            ultimo_erro = erro
            if tentativa < TENTATIVAS:
                time.sleep(2 * tentativa)
    raise RuntimeError(f"Falha ao consultar {url}: {ultimo_erro}")


def periodo_disponivel() -> int:
    periodos = buscar_json(f"{BASE}/v3/agregados/6579/periodos")
    anos = sorted(int(p["id"]) for p in periodos if str(p.get("id", "")).isdigit())
    if not anos:
        raise RuntimeError("A API do IBGE nao retornou periodos para a populacao.")
    return anos[-1]


def populacao_por_municipio(uf_id: int, ano: int) -> dict[int, int]:
    url = (
        f"{BASE}/v3/agregados/6579/periodos/{ano}/variaveis/9324"
        f"?localidades=N6[N3[{uf_id}]]"
    )
    dados = buscar_json(url)
    series = dados[0]["resultados"][0]["series"]
    populacao: dict[int, int] = {}
    for item in series:
        valor = item.get("serie", {}).get(str(ano))
        if valor in (None, "", "-"):
            continue
        populacao[int(item["localidade"]["id"])] = int(valor)
    return populacao


def main() -> int:
    ano = periodo_disponivel()
    print(f"Periodo de populacao: {ano}")

    estados = buscar_json(f"{BASE}/v1/localidades/estados?orderBy=nome")
    ufs: dict[str, dict] = {}

    total_municipios = 0
    total_localidades = 0
    faltando_populacao: list[str] = []

    for estado in estados:
        sigla = estado["sigla"]
        regiao_ibge = estado["regiao"]["sigla"]
        regiao = "N" if regiao_ibge in ("N", "NE") else "S"

        municipios = buscar_json(
            f"{BASE}/v1/localidades/estados/{sigla}/municipios?orderBy=nome"
        )
        populacao = populacao_por_municipio(int(estado["id"]), ano)
        total_localidades += len(municipios)

        lista = []
        for municipio in municipios:
            codigo = int(municipio["id"])
            habitantes = populacao.get(codigo)
            if habitantes is None:
                faltando_populacao.append(f"{municipio['nome']}/{sigla}")
                continue
            lista.append([str(codigo), municipio["nome"], habitantes])

        if not lista:
            raise RuntimeError(f"Nenhum municipio com populacao para {sigla}.")

        ufs[sigla] = {"nome": estado["nome"], "regiao": regiao, "municipios": lista}
        total_municipios += len(lista)
        print(f"  {sigla}: {len(lista)} municipios")

    if faltando_populacao:
        print(
            "ERRO: {} municipios sem populacao ({})".format(
                len(faltando_populacao), ", ".join(faltando_populacao[:10])
            ),
            file=sys.stderr,
        )
        return 1

    # O IBGE pode criar/distratar municipios; validamos contra a propria lista
    # de localidades e contra um piso historico para detectar resposta truncada.
    if total_municipios != total_localidades:
        print(
            "ERRO: {} municipios com populacao para {} localidades.".format(
                total_municipios, total_localidades
            ),
            file=sys.stderr,
        )
        return 1

    if total_municipios < 5500:
        print(
            f"ERRO: apenas {total_municipios} municipios; resposta parece truncada.",
            file=sys.stderr,
        )
        return 1

    if len(ufs) != 27:
        print(f"ERRO: esperadas 27 UFs, encontradas {len(ufs)}.", file=sys.stderr)
        return 1

    dados = {
        "gerado": date.today().isoformat(),
        "fontes": {
            "populacao": f"IBGE - Estimativas de populacao ({ano})",
            "teto": "CAIXA - Teto do imovel por porte populacional (2026)",
        },
        "ufs": ufs,
    }

    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    with SAIDA.open("w", encoding="utf-8", newline="\n") as arquivo:
        json.dump(dados, arquivo, ensure_ascii=False, separators=(",", ":"))

    tamanho = SAIDA.stat().st_size
    print(f"OK: {SAIDA} ({total_municipios} municipios, {tamanho / 1024:.0f} KB)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
