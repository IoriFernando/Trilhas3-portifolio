# Desafio 02 — Automação de processos nas áreas de negócio

**Formato:** dupla · **Curso relacionado:** [Curso 2](../cursos/02-curso-2-orquestracao-e-indicadores.md)

## Situação escolhida
Uma hamburgueria em **Araioses (MA)** recebia pedidos por telefone ou no balcão. Para atender mais gente, criou um site (formulário) para pedidos de delivery e retirada rápida. A demanda cresceu e a operação ficou sobrecarregada: a equipe tinha dificuldade para separar os pedidos e organizar as entregas, e os motoboys cruzavam a cidade sem necessidade.

## Processo proposto (TO-BE)
- O cliente faz o pedido pelo formulário: nome, telefone/WhatsApp, itens, tipo de entrega, região, endereço e forma de pagamento.
- **Retirada** → registro na planilha de retirada → pedido separado para o balcão.
- **Delivery** → registro na planilha de delivery → associação à região de um dos **5 motoboys**.

## Automação no Make
- **Cenário 1 (Triagem):** monitora novos pedidos, classifica em retirada ou delivery e registra na planilha certa. Pedidos de delivery seguem via **HTTP** para o Cenário 2.
- **Cenário 2 (Direcionamento do motoboy):** recebe os dados pelo **Webhook**, identifica a região, consulta a planilha e registra o motoboy responsável.

## Requisitos atendidos
- Mais de um cenário no Make, cada um com uma parte do processo.
- Uso dos módulos HTTP e Webhook.
- Explicação de como o fluxo foi otimizado.

## Entregas
- Resumo do projeto em até 1 página (Google Docs ou Canva, link público).
- Vídeo no YouTube com os dois integrantes apresentando o problema, o mapa TO-BE e a automação no Make.

## Links
- Página do portfólio: conteúdo em [portifolio/src/conteudo.ts](../../portifolio/src/conteudo.ts)
- Apresentação: https://canva.link/4dmvyxhegffpp8q
- Resumo: _
- Vídeo: _
