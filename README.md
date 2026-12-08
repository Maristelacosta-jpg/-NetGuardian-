# NetGuardian

Sistema de monitoramento de redes e informações do sistema.

## Funcionalidades

- Exibe hostname e IP local
- Exibe sistema operacional e versão
- Mostra o tráfego acumulado de rede em tempo real
- Escaneia portas abertas

## Tecnologias

- Python
- Flask
- psutil
- Chart.js
- HTML e CSS

## Instalação

Execute os comandos a partir da raiz do repositório:

```bash
git clone https://github.com/Maristelacosta-jpg/-NetGuardian-.git
cd -NetGuardian-
python -m venv .venv
```

Ative o ambiente virtual:

- Windows:
  ```bash
  .venv\\Scripts\\activate
  ```
- Linux/macOS:
  ```bash
  source .venv/bin/activate
  ```

Instale as dependências:

```bash
python -m pip install -r requirements.txt
```

## Execução

A partir da raiz do projeto:

```bash
python dashboard/app.py
```

Abra no navegador:

```text
http://127.0.0.1:5000
```

## Testes

```bash
python -m pytest
```

## Estrutura

```text
NetGuardian/
├── dashboard/
│   ├── app.py
│   ├── templates/
│   │   └── index.html
│   └── static/
│       ├── style.css
│       └── app.js
├── src/
│   ├── monitor.py
│   └── scanner.py
├── tests/
│   └── test_monitor.py
├── requirements.txt
└── README.md
```
