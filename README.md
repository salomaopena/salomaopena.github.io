# Portfólio — Salomão Pena

Site pessoal estático (HTML, CSS e JavaScript puros), feito para o GitHub Pages.

## Editar o conteúdo
Todo o texto (PT e EN) está em [`js/data.js`](js/data.js). Procure por `TODO` para encontrar o que falta:
- `PROFILE.email`: email de contacto (vazio esconde o botão)
- `PROFILE.whatsapp`: número com indicativo, só dígitos (opcional; vazio esconde o botão)
- `PROFILE.youtubeVideos`: IDs de vídeos do YouTube para mostrar
- `EXPERIENCE`: datas das entradas marcadas com TODO

As publicações e a formação vêm do ORCID. Ao publicar algo novo, acrescente-o em `PUBLICATIONS`.

As cores estão no topo de [`css/style.css`](css/style.css) (variáveis `--primary`, `--accent`, etc.).

## Testar localmente
```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages
1. Crie um repositório chamado **`salomaopena.github.io`**.
2. Envie os ficheiros:
   ```bash
   git init
   git add .
   git commit -m "Portfólio inicial"
   git branch -M main
   git remote add origin https://github.com/salomaopena/salomaopena.github.io.git
   git push -u origin main
   ```
3. Em **Settings → Pages**, escolha *Deploy from a branch*, depois `main` / `/ (root)`.
4. O site fica disponível em `https://salomaopena.github.io/`.

> Se usar outro nome de repositório (ex.: `portfolio`), o endereço passa a ser `https://salomaopena.github.io/portfolio/`. Nesse caso, atualize os URLs `og:image` e `og:url` no `index.html`.

## Imagens
As fotos otimizadas estão em `assets/img/`. Os originais ficam em `assets/originals/`, que o `.gitignore` deixa fora do repositório por serem pesados.

## Estatísticas de visitas (GoatCounter)
O GitHub Pages só serve ficheiros estáticos e não corre código no servidor, por isso não dá para gravar visitas numa base de dados (SQLite ou outra) diretamente. A solução é um serviço externo de estatísticas. Este site está preparado para o **GoatCounter**: gratuito para uso pessoal, open source, sem cookies e sem banner de consentimento.

1. Crie uma conta em https://www.goatcounter.com/signup e escolha um código (este site usa `salomao`). O painel fica em `https://salomao.goatcounter.com`.
2. Em `js/data.js`, preencha `goatcounter: "salomao"`.
3. Publique. As visitas em `localhost` não contam.

O painel mostra visitas por página, de onde vieram os visitantes (Google, LinkedIn, GitHub…), país, browser, sistema e tamanho de ecrã. Não identifica pessoas.

> O GoatCounter também pode ser alojado por conta própria e, nesse caso, guarda os dados em SQLite. Para isso é preciso um servidor (VPS, Fly.io, etc.).
