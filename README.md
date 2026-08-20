# Landing Page Institucional — ORG 4K4

Site institucional de página única com rotas legais dedicadas, desenvolvido para a empresa **ORG 4K4**, com foco em autenticidade, alta performance, transparência cadastral (CNAE 7319-0/02 — Promoção de vendas), acessibilidade e total conformidade com diretrizes de plataformas de anúncios e verificação corporativa (Meta Business Suite).

---

## 📋 Dados Cadastrais Oficiais Incorporados

Todos os dados presentes no código correspondem com exatidão aos registros públicos oficiais da Receita Federal do Brasil:

| Campo | Informação Cadastral |
| :--- | :--- |
| **Nome Comercial Exibido** | ORG 4K4 |
| **Razão Social** | 68.271.537 ROBERT COSTA VICENTE DA SILVA |
| **CNPJ** | 68.271.537/0001-20 |
| **Situação Cadastral** | ATIVA |
| **Natureza Jurídica** | 213-5 — Empresário (Individual) |
| **Porte** | Microempresa (MEI / Simples Nacional) |
| **Atividade Principal (CNAE)** | 7319-0/02 — Promoção de vendas |
| **Endereço Comercial** | Rua Anacleto de Medeiros, 70, Vila Arco Iris, São Paulo — SP, CEP 04852-750 |
| **E-mail Oficial** | 4k4bybussines@gmail.com |
| **Telefone / WhatsApp** | (11) 99825-0264 (`https://wa.me/5511998250264`) |

---

## 🗂 Estrutura de Arquivos

```
Org-4K4/
├── index.html                     # Landing page principal (Hero, Sobre, Atuação, Princípios, Contato e Rodapé)
├── politica-de-privacidade.html   # Política de Privacidade em conformidade com a LGPD (Lei nº 13.709/2018)
├── termos-de-uso.html             # Termos de Uso conforme Marco Civil da Internet (Lei nº 12.965/2014)
├── contato.html                   # Página de contato direta / institucional
├── robots.txt                     # Instruções de indexação para motores de busca
├── sitemap.xml                    # Mapa do site em XML
├── README.md                      # Guia de instalação, deploy, HTTPS e verificação no Meta Business Suite
└── assets/
    ├── css/
    │   └── style.css              # Folha de estilos moderna, responsiva, com foco em acessibilidade e WCAG
    ├── js/
    │   └── main.js                # Scripts: menu mobile, scrollspy, cópia de CNPJ, validação e LGPD
    └── img/
        ├── favicon.svg            # Ícone SVG de alta resolução da marca
        └── og-image.svg           # Imagem para Open Graph / prévias de links no WhatsApp e Facebook
```

---

## 🚀 Como Testar Localmente

O projeto foi construído em **HTML5 puro, CSS moderno e JavaScript Vanilla**, sem depender de frameworks pesados, garantindo tempo de carregamento quase instantâneo e pontuação máxima no Google PageSpeed/Lighthouse.

### Opção 1: Extensão Live Server (VS Code / Antigravity IDE)
1. Abra a pasta do projeto.
2. Clique com o botão direito no arquivo `index.html`.
3. Selecione **"Open with Live Server"**.

### Opção 2: Servidor Python
No terminal, na pasta raiz do projeto, execute:
```bash
python -m http.server 8000
```
Acesse no seu navegador: `http://localhost:8000`

### Opção 3: Node.js (npx serve)
```bash
npx serve .
```

---

## 🌐 Publicação e Hospedagem Recomendadas

Para garantir alta disponibilidade, certificado SSL gratuito automático e CDN global:

1. **Cloudflare Pages / Vercel / Netlify (Recomendados):**
   - Conecte o repositório Git ou faça upload direto da pasta do projeto.
   - Não requer comando de build (Framework preset: `None` / `Static HTML`).
   - O diretório raiz de publicação é a própria pasta do projeto (`./`).

2. **Hospedagem Tradicional (cPanel / Apache / Nginx):**
   - Envie todos os arquivos para o diretório público (`public_html` ou `/var/www/html`).
   - Assegure-se de que o módulo de reescrita ou redirecionamento HTTPS esteja ativado.

---

## 🔒 Configuração de Domínio Próprio e HTTPS

1. **Certificado SSL (Obrigatório):**
   - Mantenha o certificado SSL ativo (Let's Encrypt ou emitido pela sua CDN/hospedagem).
   - Configure o redirecionamento automático de `http://` para `https://`.
2. **Canonicidade (Com ou Sem `www`):**
   - Defina sua versão canônica (ex: `https://org4k4.com.br`) e crie um redirecionamento 301 da versão com `www` (`https://www.org4k4.com.br`) para a versão principal.

---

## 🛡️ Verificação de Domínio no Meta Business Suite

Para vincular e verificar seu domínio no portfólio empresarial da Meta (Facebook/Instagram Ads), siga o passo a passo oficial:

1. Acesse o **Meta Business Suite** > **Configurações do Negócio** > **Segurança da Marca** > **Domínios**.
2. Clique em **Adicionar** > **Criar um novo domínio** e informe seu domínio raiz (ex: `org4k4.com.br`).
3. Escolha um dos três métodos oficiais de verificação:

### Método A: Tag HTML no `<head>` (Mais Rápido)
1. Copie o código `<meta name="facebook-domain-verification" content="..." />` fornecido pela Meta.
2. Abra o arquivo `index.html` e cole a tag no local indicado no `<head>`:
   ```html
   <!-- Meta Domain Verification -->
   <meta name="facebook-domain-verification" content="COLE_AQUI_SEU_CODIGO_META" />
   ```
3. Salve o arquivo e publique o site.
4. Volte ao Meta Business Suite e clique em **Verificar Domínio**.

### Método B: Registro DNS TXT
1. No painel de gerenciamento do seu domínio (ex: Registro.br, Cloudflare, GoDaddy), adicione uma entrada DNS:
   - **Tipo:** `TXT`
   - **Nome / Host:** `@` (ou deixe em branco se o painel exigir)
   - **Valor:** `facebook-domain-verification=SEU_CODIGO_AQUI`
   - **TTL:** Automático ou 3600
2. Aguarde a propagação do DNS e clique em **Verificar Domínio** na Meta.

### Método C: Upload de Arquivo HTML na Raiz
1. Baixe o arquivo de verificação da Meta (ex: `123456789.html`).
2. Cole o arquivo na raiz da pasta `Org-4K4/`.
3. Publique o site e confirme o link indicado pela Meta.

---

## ✅ Checklist de Pré-Publicação

Antes de iniciar campanhas ou análises de verificação, confirme todos os itens:

- [x] **Dados Cadastrais Coincidentes:** Razão Social, CNPJ e endereço batem exatamente com o Cartão CNPJ da Receita Federal.
- [x] **CNPJ em Texto Selecionável:** O CNPJ é exibido em texto legível por robôs e humanos (com botão de cópia fácil).
- [x] **Páginas Legais Ativas:** Links para `/politica-de-privacidade.html`, `/termos-de-uso.html` e `/contato.html` funcionando perfeitamente no rodapé e no cabeçalho.
- [x] **Consentimento LGPD:** Formulário contém caixa de seleção obrigatória vinculando o aceite à Política de Privacidade.
- [x] **Canais de Contato Testados:** E-mail `4k4bybussines@gmail.com` e link do WhatsApp `https://wa.me/5511998250264` configurados e funcionais.
- [x] **SEO e Metatags:** Open Graph, Twitter Cards, `sitemap.xml` e `robots.txt` devidamente configurados.
- [x] **Acessibilidade e Usabilidade:** Testado com teclado, contraste de cores e design 100% responsivo para celulares e desktops.
- [x] **Sem Promessas Irreais:** Nenhum conteúdo enganoso, promessa de retorno financeiro, selos falsos ou depoimentos inventados.

---

## ⚖️ Declaração de Boas Práticas e Transparência

Este projeto foi elaborado seguindo as diretrizes de transparência comercial do Marco Civil da Internet (Lei nº 12.965/2014) e da Lei Geral de Proteção de Dados (Lei nº 13.709/2018). As aprovações comerciais em plataformas de terceiros (como Meta e Google) são de competência exclusiva de suas respectivas políticas e comitês de análise.
