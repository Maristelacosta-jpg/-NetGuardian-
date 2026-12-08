# NetGuardian

O **NetGuardian** é uma aplicação Python para monitoramento básico de rede e do sistema operacional. Ele apresenta informações locais em um painel web com atualização automática e também disponibiliza funções separadas para consultar bytes enviados/recebidos e verificar portas TCP.

> Use o NetGuardian apenas em redes e dispositivos próprios ou autorizados.

## Funcionalidades

- Exibição do hostname
- Detecção do endereço IP local
- Exibição do sistema operacional e da versão
- Atualização do tráfego de rede a cada 3 segundos
- Gráfico de bytes acumulados enviados e recebidos com Chart.js
- Função Python para varredura de portas TCP
- Interface responsiva em HTML e CSS

## Tecnologias

- Python 3
- Flask
- psutil
- Chart.js
- HTML5
- CSS3
- JavaScript
- pytest

## Estrutura do projeto

```text
-NetGuardian-/
├── dashboard/
│   ├── app.py                 # Aplicação Flask e API /dados
│   ├── static/
│   │   ├── app.js             # Atualização do painel e gráfico
│   │   └── style.css          # Estilos da interface
│   └── templates/
│       └── index.html         # Página principal
├── src/
│   ├── monitor.py             # Estatísticas de rede por psutil
│   └── scanner.py             # Varredura de portas TCP
├── tests/
│   └── test_monitor.py        # Teste das estatísticas de rede
├── requirements.txt
└── README.md
```

## Pré-requisitos

- Python 3.10 ou superior
- Navegador web
- Git

## Instalação no Windows

Abra o PowerShell ou o terminal do VS Code e execute:

```powershell
cd $env:USERPROFILE
git clone https://github.com/Maristelacosta-jpg/-NetGuardian-.git
Set-Location -LiteralPath .\-NetGuardian-

python -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Instalação no Linux ou macOS

```bash
cd ~
git clone https://github.com/Maristelacosta-jpg/-NetGuardian-.git
cd -NetGuardian-

python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

## Executando o dashboard

Execute o comando a partir da raiz do projeto:

### Windows

```powershell
.\.venv\Scripts\python.exe dashboard\app.py
```

### Linux ou macOS

```bash
python dashboard/app.py
```

Depois, acesse:

<http://127.0.0.1:5000>

Para permitir acesso pela rede local, a aplicação já é iniciada com o host `0.0.0.0`. Nesse caso, outros dispositivos podem usar o endereço IP da máquina seguido da porta 5000:

```text
http://IP_DA_MAQUINA:5000
```

## API

O dashboard consome o endpoint:

```text
GET /dados
```

Exemplo de resposta:

```json
{
  "hostname": "MarisPC",
  "ip": "192.168.1.6",
  "sistema_operacional": "Windows",
  "versao": "11",
  "enviados": 125.45,
  "recebidos": 845.20
}
```

Os valores de `enviados` e `recebidos` estão em megabytes acumulados fornecidos pelo `psutil.net_io_counters()`.

## Escaneando portas pelo Python

O módulo `src/scanner.py` pode verificar uma faixa de portas TCP:

```python
from src.scanner import scan_ports

portas_abertas = scan_ports("127.0.0.1", 20, 1024)
print(portas_abertas)
```

> O escaneamento somente deve ser realizado em dispositivos nos quais você tenha autorização.

## Executando os testes

Na raiz do projeto:

```bash
python -m pytest
```

## Atualizando o projeto

```bash
git pull origin main
```

## Limitações atuais

- O gráfico mostra total acumulado de tráfego, não velocidade em MB/s.
- A detecção de IP usa uma conexão de teste para obter o endereço local.
- A varredura de portas não possui interface no dashboard.
- Os módulos `sniffer.py` e `utils.py` ainda não possuem implementação.

## Contribuições

Contribuições são bem-vindas:

1. Crie uma branch.
2. Faça suas alterações.
3. Execute os testes.
4. Abra um Pull Request.

## Licença

Consulte o arquivo de licença do repositório antes de redistribuir ou reutilizar o projeto.
