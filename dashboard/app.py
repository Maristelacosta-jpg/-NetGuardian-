from flask import Flask, jsonify, render_template
import platform
import socket

import psutil

app = Flask(__name__, template_folder="templates", static_folder="static")


def get_local_ip():
    """Obtém o IP local sem depender de DNS externo."""
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("8.8.8.8", 80))
        return sock.getsockname()[0]
    except OSError:
        try:
            return socket.gethostbyname(socket.gethostname())
        except socket.gaierror:
            return "Indisponível"
    finally:
        sock.close()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/dados")
def dados():
    net = psutil.net_io_counters()

    return jsonify(
        {
            "hostname": socket.gethostname(),
            "ip": get_local_ip(),
            "sistema_operacional": platform.system() or "Desconhecido",
            "versao": platform.release() or "Desconhecida",
            "enviados": round(net.bytes_sent / (1024 * 1024), 2),
            "recebidos": round(net.bytes_recv / (1024 * 1024), 2),
        }
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
