# Somma — experiência digital

Proposta de site para a **Somma Bucomaxilofacial & DTM**, criada no repositório `rafaelformss-blip/SITEODONTOLOGIA`.

## Acessar a prévia

- [Site publicado](https://somma-bucomaxilo.onrender.com).
- [Visualização responsiva para revisão](https://somma-bucomaxilo.onrender.com/preview.html).
- [Entrega e verificações realizadas](docs/ENTREGA.md).

## Direção

Uma apresentação editorial em marfim, petróleo e turquesa, com a marca pública da Somma, retratos reais das especialistas e uma imagem de abertura ilustrativa criada para esta proposta. Tipografia Manrope + Cormorant Garamond, contraste entre espaços abertos e seções em verde profundo, desenho vetorial da face e movimento discreto.

O site mantém a **rolagem nativa**. GSAP e ScrollTrigger controlam entradas curtas, parallax de até 25 px no desktop e transições das especialidades. Não há captura da roda do mouse, rolagem virtual, carrossel obrigatório nem seções presas por várias telas. A preferência `prefers-reduced-motion` é respeitada e o parallax é retirado no celular.

## Rodar e compilar

Requer Node.js 22.12 ou superior (o projeto indica Node 24).

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
```

Os arquivos de produção ficam em `dist/`. Toda imagem e fonte usada no site é servida localmente, sem depender de CDN de terceiros no navegador.

## Publicação no Render

- Tipo: **Static Site**.
- Repositório: `https://github.com/rafaelformss-blip/SITEODONTOLOGIA`.
- Branch: `main`.
- Build command: `npm ci && npm run build`.
- Publish directory: `dist`.
- Não requer banco de dados, servidor persistente nem variáveis secretas.
- Workspace: **rafael's workspace**.
- Implantação automática habilitada para os commits de `main`; uma atualização pelo GitHub foi acompanhada até o estado `live`.

O site foi publicado e verificado no Render. As verificações realizadas e seus limites estão registrados em `docs/ENTREGA.md`.

## O que funciona

- Menu responsivo, navegação por âncoras e indicação da seção atual.
- Quatro áreas de atuação com abas acessíveis por mouse, toque e teclado.
- Abertura de informações sobre as especialistas.
- Perguntas frequentes em elementos `details` nativos.
- Dialog de contato acessível, com fechamento por Escape e restauração de foco.
- Nome opcional e assunto geram uma mensagem codificada para o WhatsApp público da clínica; **o usuário decide se quer enviá-la**. O site não confirma consultas nem envia mensagens automaticamente.
- Telefone, Instagram, perfis profissionais e localização no Google Maps.
- Informações de privacidade, fontes e caráter demonstrativo da proposta.

## Conteúdo e edição

- `index.html`: estrutura e conteúdo principal.
- `src/style.css`: identidade, layout, responsividade e estados visuais.
- `src/main.js`: GSAP, navegação, abas e contato.
- `public/images/`: imagens otimizadas.
- `docs/SUPERPROMPT.md`: briefing completo e reutilizável que orientou a implementação.
- `docs/DECISOES.md`: direção de arte e decisões do projeto.
- `docs/FONTES-E-IMAGENS.md`: procedência das informações e imagens.

Esta é uma **prévia de apresentação**. A página e `robots.txt` impedem indexação intencional. Para a versão institucional definitiva, a clínica deve validar textos, registros, direitos de uso de imagens, contato e endereço; depois disso, configurar domínio, URL canônica, metadados de compartilhamento absolutos e política de privacidade definitiva, e remover o bloqueio de indexação. Não há avaliações fictícias, promessas de resultados ou simulação de agenda.

## Fontes de base

- [Instagram da Somma](https://www.instagram.com/sommabucomaxilo/)
- [Linktree da Somma](https://linktr.ee/sommabucomaxilo)
- [Dra. Amanda Lustosa](https://www.doctoralia.com.br/perfil/amanda-lustosa)
- [Dra. Ana Paula Marinho Lopes](https://www.doctoralia.com.br/perfil/ana-paula-marinho-lopes-2)

Conteúdo público consultado em 22 de dezembro de 2026. As informações curriculares e os registros são os publicados nos perfis profissionais, sem afirmar consulta cadastral ao conselho.

