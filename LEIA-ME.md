# Art Book Fair Database — como colocar no ar

Endereço final: **https://artbookfairdatabase.lagosta.press**

Nesta pasta:
- `index.html` — o site inteiro, num arquivo só
- `CNAME` — diz ao GitHub qual é o subdomínio
- `apps-script.gs` — o código da planilha que recebe os envios do Submit (não precisa ir para o GitHub)

---

## 1. Planilha que recebe os envios (10 min)

1. No Google Drive, crie uma planilha nova, por exemplo "Art Book Fair Database — Submissions".
2. Menu **Extensões → Apps Script**. Apague o que estiver lá e cole todo o conteúdo de `apps-script.gs`. Salve.
3. Clique em **Implantar → Nova implantação**. Em "Tipo", escolha **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Clique em **Implantar** e autorize com sua conta Google (o Google vai avisar que o app não é verificado: clique em "Avançado" e continue; o app é seu).
5. Copie a **URL do app da Web** (termina em `/exec`).
6. Abra `index.html` num editor de texto, procure a linha
   `const SHEET_URL='';`
   e cole a URL entre as aspas:
   `const SHEET_URL='https://script.google.com/macros/s/…/exec';`
7. Salve.

Cada envio vira uma linha na aba **Submissions** (ela é criada sozinha no primeiro envio), com status `new`, e chega um aviso em hello@lagosta.press. Para não receber e-mail, troque `NOTIFY` por `''` no script e implante de novo.

Enquanto a URL não estiver colada, o formulário continua funcionando no modo "copie e mande para hello@lagosta.press".

## 2. GitHub

1. Crie um repositório novo, por exemplo `artbookfairs` (público).
2. **Add file → Upload files**: suba `index.html` e `CNAME`. Commit.
3. **Settings → Pages**: em "Build and deployment", Source **Deploy from a branch**, branch **main**, pasta **/ (root)**. Salve.
4. Em **Custom domain**, confira que aparece `artbookfairdatabase.lagosta.press` (vem do arquivo CNAME). Salve.

## 3. DNS (Namecheap, como no site da Solta)

1. Namecheap → Domain List → lagosta.press → **Advanced DNS**.
2. Adicione um registro:
   - Type: **CNAME Record**
   - Host: **artbookfairdatabase**
   - Value: **SEU-USUARIO.github.io** (o seu usuário ou organização do GitHub, com ponto no final se o painel pedir)
   - TTL: Automatic
3. Espere alguns minutos (às vezes até umas horas). Volte em **Settings → Pages** e marque **Enforce HTTPS** quando a opção liberar.

## 4. Atualizar depois

- **Feiras:** ficam na lista `const E=[…]` (datas) e no `const INFO=…` (about, site, Instagram) dentro do `index.html`. Edite, salve e suba de novo no GitHub.
- **Envios aprovados:** copie da planilha para essas listas.
- Próximo passo possível: o site ler a lista de feiras direto de uma aba da planilha, para ninguém precisar mexer no código.

## 5. Contador de visitas (PostHog)

Já está ligado no `index.html`, no projeto "Default project" do seu PostHog (região US). Não precisa fazer nada.

O que aparece no PostHog (filtre por **$host = artbookfairdatabase.lagosta.press**):
- **$pageview** — cada visita (painel "Web analytics" mostra visitantes, páginas, países, origem).
- **about_opened**, **submit_opened**, **submit_sent** — quem abriu o About, o formulário e quem enviou uma feira.
- Cliques em links (Website, Instagram, Map) entram sozinhos pelo autocapture.

Roda **sem cookies** e **sem gravação de sessão**, então não precisa de banner de consentimento. O lado ruim: a mesma pessoa voltando outro dia conta como visitante novo.

Para o lagosta.press principal, use o arquivo `posthog-lagosta-press.html` (mesmo projeto, mesmas regras).

## 6. Google (páginas das feiras)

O `build.js` lê as listas `E` e `INFO` do `index.html` e gera o que o Google lê:
- a lista de feiras escrita no próprio HTML
- uma página por feira, em `fairs/nome-da-feira/`: o próprio site, já aberto naquela feira
- `sitemap.xml` e `robots.txt`

**Depois de qualquer mudança nas feiras, rode `node build.js` e suba tudo junto.** Sem isso, o calendário atualiza e as páginas das feiras ficam com a data velha. Não edite nada dentro de `fairs/` à mão: é refeito a cada vez.

O endereço da página vem do nome da feira. Se mudar o nome, o endereço muda e os links antigos param de funcionar.

Para ver antes de publicar: `node build.js --preview pasta`.
