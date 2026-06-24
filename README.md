# Smith & Co Landing

Landing page institucional da Smith & Co para divulgação de capachos, tapetes e pisos personalizados, com chamada direta para orçamento via WhatsApp.

## Tecnologias

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React

## Requisitos

- Node.js 18.17 ou superior
- npm

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse a aplicacao em:

```text
http://localhost:3000
```

## Scripts

```bash
npm run dev
```

Executa a aplicacao em modo de desenvolvimento.

```bash
npm run build
```

Gera a versao de producao.

```bash
npm run start
```

Executa a versao de producao gerada pelo build.

```bash
npm run lint
```

Executa a verificacao de lint do Next.js.

## Estrutura

```text
app/
  globals.css      Estilos globais e Tailwind
  layout.tsx       Layout raiz e metadados
  page.tsx         Pagina principal da landing
public/assets/     Imagens, videos e arquivos publicos
```

## Assets

Os arquivos publicos usados pela landing ficam em `public/assets`. Para referenciar novos arquivos nas paginas, use caminhos iniciando por `/assets/...`.
