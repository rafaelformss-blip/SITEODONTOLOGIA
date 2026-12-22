# Entrega e verificação

Prévia da **Somma Bucomaxilofacial & DTM**, publicada e verificada em **22 de dezembro de 2026**.

## Acessos

- [Site publicado](https://somma-bucomaxilo.onrender.com).
- [Visualização responsiva para revisão](https://somma-bucomaxilo.onrender.com/preview.html).
- [Repositório no GitHub](https://github.com/rafaelformss-blip/SITEODONTOLOGIA).
- [Superprompt utilizado](./SUPERPROMPT.md).

## Publicação

O projeto está em um **Static Site do Render**, no **rafael's workspace**, com publicação de `dist` e build `npm ci && npm run build`.

A implantação automática acompanha a branch `main`. Uma atualização enviada ao GitHub foi acompanhada no Render até o estado **`live`**, e a página pública foi aberta para revisão.

## Verificações realizadas

- Build de produção do Vite e verificação de sintaxe do JavaScript concluídos sem erros.
- Inspeção visual da página pública no navegador em largura de **1.363 px** e, no visualizador responsivo, em **390 px** e **320 px**, sem transbordamento horizontal observado.
- Menu, abas por teclado, perguntas frequentes, informações das profissionais e diálogo de contato verificados em funcionamento.
- Imagens e fontes locais carregadas na página publicada.
- Formulário executado em **jsdom**, usando o `main.js` real e substitutos das APIs de animação do GSAP. A captura de `window.open` confirmou a URL do WhatsApp para **5594992837000**, inclusive a codificação de nome com caracteres especiais. **Nenhuma mensagem foi enviada.**

O teste do formulário verifica a preparação do link; a confirmação de uma consulta depende da conversa com a equipe. O site não agenda nem envia mensagens automaticamente.

## Limites e continuidade

O suporte a `prefers-reduced-motion` está implementado. A verificação dessa preferência no sistema operacional e uma medição formal de desempenho permanecem pendentes; esta entrega não atribui nota de Lighthouse nem garante taxa de quadros.

A imagem da abertura é **ilustrativa, criada por IA**. Os retratos das profissionais são reais e têm procedência registrada em [Fontes e imagens](./FONTES-E-IMAGENS.md).

Esta versão é um conceito de apresentação com bloqueio de indexação. Antes de assumir caráter institucional, a clínica deve validar conteúdo, identificação profissional, imagens e contatos. As decisões visuais e técnicas estão em [Decisões](./DECISOES.md).
