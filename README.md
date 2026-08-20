# Landing Page Institucional — ORG 4K4 (Dark Mode Editorial)

Site institucional de página única com rotas legais dedicadas, desenvolvido para a empresa **ORG 4K4**. Esta versão adota uma direção de arte **Dark Mode Editorial**, minimalista, tipográfica e assimétrica, eliminando qualquer estética genérica de template de IA, excesso de cards ou clichês corporativos de SaaS.

---

## 📋 Respostas Obrigatórias de Revisão e Conformidade

### 1. Quais elementos visuais foram usados para evitar aparência de template?
* **Dark Mode Editorial Personalizado:** Fundo carvão profundo (`#0B0D0F`), superfícies em grafite (`#12161A`), texto em off-white (`#F2F0E9`) e destaque em verde-lima controlado (`#C7F36B`), evitando o padrão azul corporativo de SaaS.
* **Composição Assimétrica e Tipográfica:** Títulos alinhados à esquerda com grande escala visual, sem a repetição previsível de "badge centralizado + título + subtítulo + 4 cards idênticos".
* **Lista Editorial com Hairline Dividers:** A seção de atuação foi estruturada como uma lista numerada elegante (`01` a `04`) com divisões finas e respiro visual, em vez de cartões de software com ícones genéricos de biblioteca.
* **Ficha Técnica Integrada:** O bloco "Dados da empresa" substitui o antigo cartão branco flutuante por uma composição sóbria e integrada, com tipografia monoespaçada apenas nos dados técnicos.
* **Zero Imagens Artificiais:** Não foram utilizadas fotos de bancos de imagens, pessoas sorrindo em call center, ilustrações 3D, gradientes roxos ou elementos futuristas artificiais.

### 2. Onde aparecem razão social, CNPJ, endereço, telefone e e-mail?
* **Razão Social (`68.271.537 ROBERT COSTA VICENTE DA SILVA`):**
  * Na seção "Sobre a ORG 4K4" > Ficha "Dados da empresa".
  * No rodapé institucional de todas as páginas (`index.html`, `politica-de-privacidade.html`, `termos-de-uso.html`, `contato.html`).
  * Na Política de Privacidade e nos Termos de Uso (em texto selecionável).
  * No Schema JSON-LD no `<head>`.
* **CNPJ (`68.271.537/0001-20`):**
  * Na linha de credibilidade inferior do Hero.
  * Na ficha "Dados da empresa" (com botão de cópia rápida).
  * No rodapé institucional de todas as páginas em texto selecionável.
  * No Schema JSON-LD (`taxID`).
* **Endereço (`Rua Anacleto de Medeiros, 70, Vila Arco Iris, São Paulo — SP, CEP 04852-750`):**
  * Na ficha "Dados da empresa".
  * Na seção "Contato" e na página `contato.html`.
  * No rodapé institucional e na Política de Privacidade.
* **Telefone / WhatsApp (`(11) 96364-0794` / `https://wa.me/5511963640794`):**
  * Na seção "Contato" (link direto de chamada e botão de WhatsApp).
  * Na página `contato.html`.
  * No rodapé institucional e no Schema JSON-LD.
* **E-mail (`4k4bybussines@gmail.com`):**
  * Na seção "Contato" e na página `contato.html`.
  * No rodapé de todas as páginas e nas páginas legais.

### 3. Quais informações ainda dependem de confirmação do cliente?
* **Perfis em Redes Sociais:** Não foram adicionados ícones ou links de redes sociais (como Instagram, Facebook ou LinkedIn) para evitar links quebrados ou perfis não oficiais. Caso o responsável possua perfis ativos, basta adicioná-los no rodapé.
* **Código de Verificação da Meta:** A tag está preparada no `<head>`, aguardando apenas a inserção do código pelo responsável.

### 4. Onde o responsável deve inserir a verificação de domínio da Meta?
No arquivo `index.html`, dentro da tag `<head>`, no comentário demarcado entre as linhas 33 e 41:
```html
<!--
  VERIFICAÇÃO DE DOMÍNIO — META BUSINESS SUITE
  Substitua a tag abaixo pelo código gerado no Meta Business Manager:
-->
<meta name="facebook-domain-verification" content="SEU_CODIGO_DE_VERIFICACAO_AQUI" />
```

### 5. Quais rastreadores e cookies foram instalados, se houver?
* **Nenhum rastreador de terceiros foi instalado.** Não há Meta Pixel, Google Analytics, Google Tag Manager, hotjar ou scripts invasivos.
* **Cookies/Armazenamento Utilizado:** Apenas o `localStorage` do navegador é utilizado para armazenar o consentimento do banner de privacidade (`org4k4_cookie_consent_v1`), sem capturar dados de navegação ou perfis de usuários.

---

## 🗂 Estrutura do Projeto

```
Org-4K4/
├── index.html                     # Landing page principal (Hero, Atuação, Sobre, Princípios, Contato e Rodapé)
├── politica-de-privacidade.html   # Política de Privacidade LGPD (Lei nº 13.709/2018)
├── termos-de-uso.html             # Termos de Uso (Marco Civil da Internet)
├── contato.html                   # Página de contato direta
├── robots.txt                     # Instruções de indexação para motores de busca
├── sitemap.xml                    # Mapa do site em XML
├── README.md                      # Documentação completa e respostas de revisão
└── assets/
    ├── css/
    │   └── style.css              # Folha de estilos Dark Mode Editorial sem dependências
    ├── js/
    │   └── main.js                # Scripts: menu mobile, scrollspy, cópia de CNPJ, validação e LGPD
    └── img/
        ├── favicon.svg            # Favicon vetorial dark/lime
        └── og-image.svg           # Open Graph visual editorial para WhatsApp e redes
```

---

## 🚀 Como Testar e Publicar

### Teste Local
```bash
python -m http.server 8000
```
Acesse: `http://localhost:8000`

### Publicação (Vercel / Cloudflare Pages / Netlify)
1. Conecte seu repositório GitHub: `https://github.com/VitoHenrique/org4k4`
2. Configure o build como estático (sem framework, diretório raiz `./`).
3. Conecte seu domínio próprio e ative o certificado SSL/HTTPS.

---

## ⚖️ Declaração de Transparência
Este projeto foi desenvolvido em conformidade com as diretrizes do Marco Civil da Internet (Lei nº 12.965/2014) e da LGPD (Lei nº 13.709/2018). As aprovações comerciais em plataformas como Meta e Google são de competência exclusiva de seus respectivos comitês e políticas.
