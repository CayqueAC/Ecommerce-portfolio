# 🛒 Portfolio Marketplace Platform

Uma plataforma completa de e-commerce e marketplace construída do absoluto zero para demonstrar habilidades avançadas de desenvolvimento Full Stack. Este projeto foi arquitetado para suportar desde lojas virtuais simples até múltiplos vendedores (multi-tenant), utilizando um banco de dados relacional complexo, otimização extrema e as melhores práticas da web moderna.

## 🚀 Destaques e Funcionalidades Sênior

### 1. Autenticação Segura e Avançada 🔐
- Login e Registro interligados com **NextAuth.js** (autenticação via servidor).
- Senhas protegidas e encriptadas através de hashing usando `bcrypt`.
- **Segurança de Nível Bancário:** Implementação 100% "In-House" de **Autenticação em Dois Fatores (2FA)**. O usuário pode gerar um QR Code com a biblioteca `speakeasy` e ativar o TOTP, tornando a conta invulnerável. O sistema intercepta o login e exige o token de 6 dígitos se ativado.

### 2. Ecossistema Relacional (Prisma + SQLite) 🏢
- Modelagem de dados altamente acoplada.
- **Variações de Produtos (SKUs):** O banco de dados compreende produtos que possuem Tamanhos e Cores distintas, garantindo gestão granular de estoque por variação.
- Suporte a múltiplas **Lojas (Sellers)** sob a mesma plataforma, abrindo a arquitetura para atuar como um verdadeiro Marketplace.

### 3. Experiência de E-commerce Refinada 🛍️
- **Busca Global Instantânea (Autocomplete):** Ao digitar no cabeçalho, uma API Route debounced é acionada, trazendo sugestões de produtos em tempo real com fotos e preços num dropdown super responsivo.
- **Carrinho Dinâmico:** Um Cart persistente e flutuante que sabe reconhecer e agrupar separadamente múltiplas "variações" do mesmo produto para não mesclar as cores/tamanhos errados.
- **Cupons Reais:** Server Actions validam cupons de desconto (`PERCENTAGE` ou `FIXED`) diretamente no banco de dados e aplicam as deduções dinamicamente.
- **Wishlist (Lista de Desejos):** Integração total com o servidor para favoritar itens que sincronizam perfeitamente entre o perfil do usuário e a vitrine.
- **Avaliações (Reviews):** Sistema de 1-5 estrelas protegido por autenticação. O cálculo das médias é injetado diretamente em tela.
- **Catálogo de Endereços:** CRUD completo de locais de envio para o usuário.

### 4. Admin CMS de Alta Performance 👑
- Dashboard protegida contra acessos não autorizados.
- Ferramentas de criação rápida de novos produtos.
- **Importador CSV Resiliente:** Um parser *customizado* construído in-house para processar planilhas inteiras, que lida com aspas duplas, ignora headers incorretos, limpa os dados e insere centenas de produtos simultaneamente usando `createMany`.

## 🛠️ Tecnologias Utilizadas
- **Next.js 15 (App Router)** - Framework React Full-Stack.
- **React 19** - UI e Client Components de alta velocidade.
- **Prisma (v6)** - ORM para modelagem tipada e transações seguras no banco de dados.
- **SQLite** - Banco de dados relacional.
- **NextAuth.js (v4)** - Gerenciamento de Sessão.
- **bcrypt & speakeasy** - Criptografia, Hash e 2FA/TOTP.
- **Vanilla CSS (CSS Modules)** - Interface "Glassmorphism" construída com zero frameworks CSS pesados, provando o domínio de fundamentos de layout, micro-animações e variáveis dinâmicas.

## ⚡ Como Executar Localmente

Siga estas instruções para inicializar a aplicação em sua máquina:

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Atualize o Banco de Dados:
   Isso sincronizará o Prisma e criará o arquivo SQLite `dev.db`:
   ```bash
   npx prisma db push
   npx prisma generate
   ```

3. Configure as Variáveis de Ambiente:
   Crie um arquivo `.env` na raiz e adicione a chave secreta de autenticação e a URL do banco:
   ```env
   NEXTAUTH_SECRET=sua_chave_secreta_super_forte
   NEXTAUTH_URL=http://localhost:3000
   DATABASE_URL="file:./dev.db"
   ```

4. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

Acesse o sistema em [http://localhost:3000](http://localhost:3000).

### 🔑 Acesso de Administrador
O banco de dados é automaticamente populado com um usuário administrador padrão para que você tenha acesso imediato ao painel de controle (onde fica a ferramenta de importação CSV, listagem de produtos, etc.).

**Login de Administrador:**
- **Email:** `admin@portfolio.com`
- **Senha:** `admin123`

---
Feito de programador para programadores! Um projeto limpo, sofisticado e feito para o mundo real. 🌟
