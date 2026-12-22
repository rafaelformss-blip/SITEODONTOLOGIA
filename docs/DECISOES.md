# Decisões de produto e direção visual

Documento de orientação da apresentação da **Somma Bucomaxilofacial & DTM**. As decisões abaixo descrevem o projeto; não constituem uma declaração de aprovação pela clínica. Resultados de testes e publicação devem ser registrados apenas depois de executados.

## Objetivo

Criar uma prévia de site com presença visual, clareza e navegação confortável, usando informações públicas da Somma. O pedido inclui um superprompt reutilizável, a implementação no repositório `rafaelformss-blip/SITEODONTOLOGIA` e uma visualização publicada no Render.

## Identidade

A referência é a marca publicada pela própria clínica: lettering fluido, turquesa e símbolo de perfil facial. A proposta amplia essa linguagem com fundo marfim, verde-petróleo, tipografia editorial e fotografias de tons naturais.

**Cormorant Garamond** cria contraste nos títulos; **Manrope** sustenta os textos, a navegação e os controles. Espaço, escala, recorte de imagem e alinhamento têm prioridade sobre a quantidade de efeitos.

Os ativos públicos de marca foram identificados no [Linktree oficial](https://linktr.ee/sommabucomaxilo): [lettering](https://ugc.production.linktr.ee/416d145f-ef77-48e3-a2bd-44f399a3174e_image.png) e [símbolo](https://ugc.production.linktr.ee/a0de26a3-0fce-46c6-bd80-3a014dfad0ec_Logotipo-Atualizado.png?io=true&size=avatar-v3_0).

## Conteúdo

A apresentação se concentra em cirurgia bucomaxilofacial, DTM e dores faciais, de acordo com os canais públicos. A bio do [Instagram](https://www.instagram.com/sommabucomaxilo/) também divulga cirurgias com sedação, sisos, implantes, trauma, bruxismo e implantes faciais.

O WhatsApp publicado no Linktree é **(94) 99283-7000**. No site, o destino utiliza o formato internacional `https://wa.me/5594992837000`, acrescentando o DDI brasileiro ao número público.

O endereço encontrado é **Edifício Amazon Center, sala 404, Folha 26, quadra 14, lote 1, Nova Marabá, Marabá–PA**. A localização está vinculada no Linktree e também aparece nos perfis profissionais. CEP e horários não devem ser preenchidos com base em diretórios que divergem.

Os nomes **Dra. Amanda Lustosa** e **Dra. Ana Paula Marinho Lopes** constam nos respectivos [perfis](https://www.doctoralia.com.br/perfil/amanda-lustosa) [profissionais](https://www.doctoralia.com.br/perfil/ana-paula-marinho-lopes-2). Os registros publicados são CRO-PA 8450 e CRO-PA 5783, respectivamente. Isso é uma referência ao conteúdo público desses perfis, não uma consulta de situação cadastral ao conselho.

Não foram usadas como base afirmações sobre quantidade de pacientes, taxas de sucesso, prêmios ou avaliações agregadas. Não há necessidade de criar depoimentos para preencher a composição.

## Imagens

A imagem editorial da abertura pode ser gerada por IA e deve receber crédito acessível como ilustração. Ela não representa paciente, resultado clínico, integrante da equipe ou instalação da Somma.

Fotos que identifiquem profissionais precisam corresponder às pessoas citadas e ter origem registrada. Imagens ilustrativas de ambientes não devem ser legendadas como instalações reais. Arquivos finais essenciais ficam no repositório para evitar dependência de links temporários de redes sociais.

## Movimento

GSAP e ScrollTrigger dão ritmo às entradas e a algumas camadas de parallax. A rolagem permanece nativa; não há justificativa de produto para exigir longos trechos de scroll com a tela presa.

Os efeitos devem usar principalmente `transform` e `opacity`, com amplitude pequena e adaptação para celular. A preferência por movimento reduzido desliga os deslocamentos e preserva a navegação. A página deve continuar legível se a biblioteca de animação falhar.

## Contato e dados

O fluxo de avaliação prepara uma mensagem para o WhatsApp. O usuário revisa e envia a mensagem no serviço externo; a equipe confirma a disponibilidade. A interface não pode simular uma consulta confirmada ou uma mensagem entregue.

O formulário deve pedir o mínimo necessário. Não existe necessidade de banco de dados, prontuário, coleta de histórico clínico ou armazenamento persistente para a finalidade desta prévia. Links de contato não autorizam o agente a enviar mensagens durante testes.

## Tecnologia e publicação

A implementação prevista utiliza **Vite + HTML/CSS/JavaScript + GSAP**, com build estático. Essa escolha atende à página institucional e às interações propostas sem exigir um servidor em execução.

O destino é um **Static Site no Render**, vinculado ao repositório escolhido. A criação do serviço depende da confirmação do workspace. Atualização automática e sucesso do deploy só podem ser declarados depois da inspeção do estado efetivo.

O site permanece identificado como prévia e recebe `noindex, nofollow` até haver decisão explícita sobre uma publicação oficial. Não se presume que um subdomínio de demonstração seja o domínio da clínica.

## Critério de conclusão

A conclusão exige build aprovado, revisão visual em desktop e celular, interações essenciais verificadas, foco e movimento reduzido conferidos, fontes e imagens carregando e URL pública aberta depois do deploy. A mera aceitação de um pedido de publicação não comprova que o site está disponível.

O [superprompt](./SUPERPROMPT.md) detalha esses critérios e orienta futuras alterações. Atualizações devem preservar a veracidade do conteúdo, a rolagem natural e a mesma qualidade de interação em todos os tamanhos de tela.
