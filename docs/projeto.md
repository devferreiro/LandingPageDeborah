# Estrutura de Pastas do Projeto (O Modelo)

Para que o projeto seja "clonável" e fácil de alterar, a organização dentro da pasta `/tactit` (app) seguirá este padrão:

- **`/src/data`**: Contém arquivos `.json` com todos os textos do site (Hero, Serviços, FAQ).
- **`/public/assets`**: Subpastas específicas para `images`, `icons` e `logos`, sempre priorizando formatos leves como WebP.
- **`/src/config`**: Um arquivo `theme.ts` para centralizar as cores do Tailwind e informações de contato (WhatsApp).

---

## Template do Documento Local: `/docs/projeto.md`

Este é o documento que você preencherá para cada cliente. Ele servirá de guia para o desenvolvimento:

### 1. Ficha Técnica do Cliente
- **Nome da Empresa:** [Ex: TactIT]
- **Nicho de Atuação:** [Ex: Desenvolvimento de Software]
- **Objetivo Principal:** [Ex: Captar leads para WhatsApp através de site institucional]

### 2. Identidade Visual Local
- **Paleta de Cores:**
  - **Primary:** [Ex: #1D2D50 (Deep Blue)]
  - **Accent:** [Ex: #007BFF (Electric Blue)]
- **Logo Principal:** Localizado em `/public/assets/logos/main-logo.webp`

### 3. Estrutura de Conteúdo (Referência para IA)
- **Nível do Projeto:** Lvl 1 (Landing Page) ou Lvl 2 (Institucional).
- **Páginas Ativas:**
  - [x] Home (Landing Page)
  - [ ] Portfolio (Institucional)
  - [ ] Sobre Nós
- **Origem dos Dados:** Todos os textos devem ser consumidos obrigatoriamente de `/src/data/content.json`.

---

## Como este esqueleto facilita o "Git Clone"

Com essa documentação definida, o processo para um novo cliente (ex: Cliente 15) será:

1. **Clone:** Você clona o repositório "mestre" da TactIT.
2. **Atualização de Ativos:** Substitui as imagens na pasta `/public/assets` mantendo os mesmos nomes de arquivo.
3. **Configuração de Dados:** Altera apenas o `content.json` com os novos textos e o `theme.ts` com as novas cores.
4. **Deploy:** Como o `Dockerfile` e o `docker-compose.yml` já seguem o padrão global de 128MB de RAM, o deploy na VPS Hostinger é imediato.
