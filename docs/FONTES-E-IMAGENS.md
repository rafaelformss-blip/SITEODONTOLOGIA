# Fontes, marca e imagens

Consulta: 22/12/2026. Este documento distingue a pesquisa pública da direção criativa da proposta.

## Informações usadas

| Dado | Fonte pública |
| --- | --- |
| Nome, cirurgia bucomaxilofacial, DTM, sedação, sisos, implantes, trauma, bruxismo e implantes faciais | https://www.instagram.com/sommabucomaxilo/ — biografia no HTML público do perfil |
| Posicionamento de conforto para cirurgia e cuidado de dores faciais | https://linktr.ee/sommabucomaxilo |
| Telefone (94) 99283-7000, Instagram e localização | https://linktr.ee/sommabucomaxilo |
| Amanda Lustosa, CRO-PA 8450 e formação em cirurgia e traumatologia bucomaxilofacial na Santa Casa de São Paulo | https://www.doctoralia.com.br/perfil/amanda-lustosa |
| Ana Paula Marinho Lopes, CRO-PA 5783, formação no HU-USP, DTM e Dor Orofacial e responsabilidade técnica | https://www.doctoralia.com.br/perfil/ana-paula-marinho-lopes-2 |
| Edifício Amazon Center, sala 404, Av. VP-8, Folha 26, Quadra 14, Lote 1, Marabá — PA | Perfis profissionais acima e Maps vinculado pela própria clínica no Linktree |

O WhatsApp do Linktree aparece sem o DDI brasileiro. O site acrescenta `55` ao número publicado: `https://wa.me/5594992837000`. Nenhuma mensagem foi enviada durante implementação ou testes.

CEPs, horários e convênios não foram incluídos por falta de uma base consistente. Não foram usados números de pacientes, taxas de sucesso, depoimentos, estrelas de avaliação, fotos de antes/depois nem supostos resultados de tratamento. Os textos de acolhimento e títulos são redação criativa para a proposta, não citações de pacientes ou promessas clínicas.

## Imagens

| Arquivo servido | Origem e uso |
| --- | --- |
| `public/images/somma-wordmark-clean.webp` | Marca publicada em https://ugc.production.linktr.ee/416d145f-ef77-48e3-a2bd-44f399a3174e_image.png . Tratamento assistido por IA para retirar o fundo de papel e isolar o lettering, preservando a referência visual. Conversão para WebP com transparência para reduzir transferência. A marca original permanece em `somma-wordmark.webp` para referência. |
| `public/images/dra-amanda-lustosa.webp` | Retrato público do perfil profissional: https://s3-sa-east-1.amazonaws.com/doctoralia.com.br/doctor/1cda5e/1cda5eeda345da7ffd9ee1208a16b0f7_large.jpg . Conversão para WebP, sem geração ou substituição de identidade. |
| `public/images/dra-ana-paula-marinho-lopes.webp` | Retrato público do perfil profissional: https://s3-sa-east-1.amazonaws.com/doctoralia.com.br/doctor/e120c7/e120c7b35435ecfe2ce91971468843d7_large.jpg . Conversão para WebP, sem geração ou substituição de identidade. |
| `public/images/hero-wellbeing.webp` e `hero-wellbeing-mobile.webp` | Fotografia editorial ilustrativa criada por IA especificamente para o conceito. Não representa paciente, médica, instalação, depoimento ou resultado. A natureza ilustrativa aparece na legenda, no texto alternativo e nos créditos acessíveis. |
| Desenho vetorial em `index.html` | Ilustração conceitual da face criada para esta interface. Não é exame, mapa diagnóstico nem planejamento cirúrgico. Pontos são decorativos e acompanham a seleção das áreas de atuação. |

O acesso público a uma imagem não equivale a uma licença irrestrita. A proposta usa a identidade da clínica indicada pelo usuário; para uso institucional/comercial definitivo, validar a autorização dos titulares para marca e retratos. Não há fotos genéricas apresentadas como ambiente real da clínica.

## Bibliotecas e fontes

- [GSAP / ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) e [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/).
- [Vite](https://vite.dev/guide/) para build estático.
- Manrope e Cormorant Garamond distribuídas pelos pacotes Fontsource, com seus arquivos de licença nas dependências. Arquivos usados são empacotados localmente.
- [Render Static Sites](https://render.com/docs/static-sites) para servir a compilação estática.
