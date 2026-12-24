# Rumo Certo: planejador de viagem

Organiza o que falta fazer antes de uma viagem longa: pendências com prazo e etapas, custos em reais e euros, de onde sai cada pagamento e quanto sobra da reserva.

Demonstração no ar: https://rafaelsassuncao.github.io/rumo-certo/

**É uma demonstração com dados fictícios.** Tudo fica no `localStorage` do navegador; não há login nem servidor. A única chamada externa é a consulta da cotação do euro (AwesomeAPI), além das fontes do Google Fonts.

## Funcionalidades
- Previsão da reserva: quanto há guardado, quanto vai sair e quanto sobra em relação a uma meta mínima.
- Pendências por categoria, com etapas, prazos e checklist de documentos obrigatórios.
- Pagamentos à vista ou parcelados, em BRL ou EUR.
- Backup em JSON (exportar e importar).

## Como rodar
```
python3 -m http.server 8000 --bind 127.0.0.1
```
Depois abra http://localhost:8000.

## Sobre o desenvolvimento
HTML, CSS e JavaScript puros, desenvolvido com auxílio de IA (Claude Code), a partir de um app de uso pessoal. Esta versão foi separada para demonstração, sem os dados e sem a integração com a nuvem.
