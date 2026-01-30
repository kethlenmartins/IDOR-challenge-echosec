const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

const cryptoHint = "J xj athj ktxxj t szrjwt zr?";
const INSTAGRAM_URL = "https://instagram.com/echo.sec";
const FORM_URL = "https://forms.gle/ofwETybgD9YxKDF96";


app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>EchoSec Challenge</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="center">
          <div class="card">
            <img src="/logo.png" alt="Logo da Liga" class="logo" />
            <h1>Que tal começar o jogo?</h1>
            <a href="/profile?id=8472">
              <button>Começar</button>
            </a>
          </div>
        </div>
      </body>
    </html>
  `);
});


app.get("/profile", (req, res) => {
  const { id } = req.query;

  if (id === "1") {
    return res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Access Granted</title>
          <link rel="stylesheet" href="/style.css">
        </head>
        <body class="hacker-bg">
          <div class="center">
            <div class="terminal">
              <div class="terminal-header">
                root@echosec:~#
              </div>
              <div class="terminal-body">
                <p class="prompt">$ access granted</p>
                <p class="success">[+] autorização concedida</p>
  
                <p class="prompt">$ cat flag.txt</p>
                <h2 class="flag">FLAG{never_trust_the_client}</h2>
  
                <div class="footer">
                  <a class="cta" href="${INSTAGRAM_URL}" target="_blank">
                    Instagram
                  </a>
                  <a class="cta" href="${FORM_URL}" target="_blank">
                    Quero entrar na liga
                  </a>
                </div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `);
  }
  

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Perfil</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="center">
          <div class="card">
            <h2>👤 Usuário #${id}</h2>

            <p class="hint">Preste atenção na URL, ela mostra mais sobre você do que imagina</p>
            <p class="hint">Quem chega primeiro é quem ganha</p>

            <hr />

            <p>César viu o Brasil ganhar em 2002 e ganhou um número favorito</p>
            <code class="crypto">${cryptoHint}</code>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Challenge rodando em http://localhost:${PORT}`);
});
