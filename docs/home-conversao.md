# Home: novos pacientes e agendamento

## Direção aprovada na conversa

Evoluir o site existente, preservando grafite, dourado, marca, fotografias dos profissionais e consultório. Agendamento desde a abertura, no cabeçalho, após conteúdo de confiança e fixo no celular. A página representa a clínica. Não usar antes/depois nesta versão institucional, nem inventar depoimentos, notas ou resultados. Manter os contatos e os links existentes para páginas internas.

## Plano de implementação

- [x] Preservar o estado anterior da home e preparar versões WebP dos arquivos existentes, sem alterar as fotografias originais.
- [x] Reorganizar index.html com apresentação, credibilidade, equipe, tratamentos, consultório/localização, primeira consulta, dúvidas e agendamento.
- [x] Criar assets/home.css com a paleta atual, contraste legível, espaços menores e layouts de 320 a 1440 px.
- [x] Criar assets/home.js para navegação móvel e eventos de clique, preservando destinos WhatsApp mesmo sem JavaScript.
- [x] Verificar links/arquivos, HTML, scripts, navegação por teclado, menu, perguntas frequentes, layouts desktop/mobile e ausência de sobreposição com barra fixa.
- [x] Entregar prévia local revisada. Publicação não faz parte desta etapa.

## Aplicação das pesquisas

- Stanford Web Credibility: pessoas reais, credenciais, endereço e contato dão suporte à credibilidade. Aplicação: equipe e localização presentes e fáceis de encontrar. https://credibility.stanford.edu/guidelines/index.html
- NN/g, Photos as Web Content: fotografias relevantes carregam informação; imagens decorativas não cumprem a mesma função. Aplicação: arquivos existentes da equipe e do consultório. https://www.nngroup.com/articles/photos-as-web-content/
- NN/g, Scrolling and Attention (2018): atenção tende a se concentrar no início. Aplicação: equipe antecipada e acesso a localização no topo. Não converter os percentuais do estudo em previsão para esta clínica. https://www.nngroup.com/articles/scrolling-and-attention/
- Tuch et al. (2012): organização familiar e menor complexidade visual ajudam primeiras impressões. Aplicação: hierarquia clara e menor repetição, preservando conteúdo útil. https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- Gray et al. (2021), PLOS ONE: localização e discussão das opções de tratamento aparecem na escolha/preferência de pacientes; pesquisa realizada na Nova Zelândia, sem causalidade de conversão local. https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0253517
- CFO (2025): orientação distingue divulgação de antes/depois por profissional e por pessoa jurídica. A home institucional concentra a confiança em equipe, qualificações e ambiente. https://website.cfo.org.br/redes-sociais-na-odontologia-fique-atento-as-normas-eticas-e-acerte-na-publicacao-dos-conteudos/

## Cores e limites das conclusões

Grafite #171717, dourado #C8A15A, marfim #F8F5EF. Preservados por continuidade de marca, preferência expressa e contraste. Não há prova específica de que esta paleta aumenta consultas. O dourado sólido sobre grafite tem contraste de aproximadamente 7,43:1; sobre marfim, 2,22:1. Textos claros usam fundo escuro; em fundo claro, usar grafite ou bronze escuro. Gradientes exigem verificar sua região de menor contraste.

## Medição

Eventos de intenção: contact_click com contact_channel e contact_placement; direction_click para rotas. São cliques, não consultas confirmadas. O GTM existente é preservado para o domínio publicado e não executa na prévia local. A configuração dos eventos no GTM e a reconciliação com contatos, agendamentos e comparecimentos dependem do atendimento e da configuração de analytics. Nenhum dado de saúde, nome ou mensagem é enviado pelo código de eventos.

## Critérios de revisão

- WhatsApp acessível por link real, sem formulário, conta, dependência de JavaScript ou promessa de horário confirmado.
- Equipe presente; credenciais reproduzidas do site existente, sem validação independente dos registros nesta implementação.
- Endereço, horários e contato consistentes com a versão existente. Horários aos sábados apenas sob agendamento.
- Sem avaliações, estrelas, descontos, escassez, resultados ou informações de convênios/estacionamento inventados.
- Navegação e conteúdo acessíveis com JavaScript indisponível e redução de movimento respeitada.
- Não alterar páginas internas nem publicar automaticamente.

## Registro de decisões

- A home existente contém alterações locais do usuário. Cópia preservada fora da pasta publicada; nova branch codex/home-conversao carrega o estado local sem descartar alterações. Implementação limitada à home e seus novos recursos.
- Execução autorizada por “monte então” após discussão da direção. Seguir implementação na sessão, sem novo ciclo de aprovação do mesmo escopo.

## Verificação da implementação — 19/09/2026

- Revisão visual em 320, 390, 768 e 1440 px; nenhuma rolagem horizontal observada. Conferidos apresentação, profissionais, tratamentos, consultório e FAQ.
- Menu móvel abre, fecha com Escape e fecha ao selecionar uma seção, movendo o foco para o destino. FAQ abre com conteúdo legível. Links de WhatsApp são nativos, com o número existente; nenhuma mensagem foi enviada.
- Auditoria estática: 52 links, 26 IDs sem duplicação, um H1, nove links WhatsApp, referências locais e âncoras válidas, JSON-LD válido, imagens com alt e dimensões. `node --check assets/home.js` passou.
- Oito imagens exibidas carregaram na prévia. Fotografias convertidas para WebP sem substituir originais. Foto principal otimizada para aproximadamente 81 KB, com variante menor de 37 KB.
- Revisão independente apontou três destinos ausentes; acessos a lentes, Delia Reichenbach e Facebook restaurados no rodapé.
- O iframe Google Maps permaneceu vazio no navegador de prévia, embora a URL retornasse HTTP 200. Mantido iframe com carregamento adiado, cartão de endereço sob o conteúdo externo e link independente para o Google Maps. A renderização do mapa externo não foi validada neste navegador.
- Eventos preparados no dataLayer; não foi configurado nem validado o recebimento em GA4/GTM. Medir consultas confirmadas com a equipe de atendimento após publicação.
- Prévia local: http://127.0.0.1:8767/ . Nenhuma publicação executada. Demais alterações preexistentes no projeto preservadas.
