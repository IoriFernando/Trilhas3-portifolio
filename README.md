# Portfólio — Trilha Automações com IA | Trilhas Inova 3

> Rascunho. Portfólio de projetos feitos no Programa Trilhas Inova 3 (Edital SECTI/FAPEMA nº 06/2026) para o **Banco de Talentos** do programa (item 6.5.5).

**Acesse o portfólio:** [trilhas3portifolio.vercel.app](https://trilhas3portifolio.vercel.app)

## Sobre mim
**Iori Fernando** · São Luís/MA · _contato (e-mail, LinkedIn, GitHub)_

Engenheiro de computação em formação, entusiasta em automações.

## Competências
| Área | Ferramentas e técnicas |
|---|---|
| Análise de processos | VSM, AS-IS/TO-BE, lead time, gargalos, 5 Porquês |
| Automação | Make.com, HTTP, Webhooks, RPA (UiPath) |
| Dados | Google Sheets: indicadores, relatórios automáticos |
| IA generativa | Engenharia de prompt, controle de qualidade de textos gerados por IA |
| Apps | Aplicativos customizados para negócio e RH |
| Interpessoais | Trabalho em equipe, comunicação, resolução de problemas |

## Projetos
| # | Projeto | Problema → Solução | Ferramentas |
|---|---|---|---|
| 1 | [Liberação de colaborador para nova obra](portifolio/src/conteudo.ts) | Lead time de 26h34min, com 17h46min parado esperando validação → aviso automático quando o status muda | VSM, 5 Porquês, Make, Sheets, Gmail |
| 2 | [Hamburgueria em Araioses](portifolio/src/conteudo.ts) | Pedidos desorganizados e rotas ruins → triagem automática e motoboy definido por região | Make (2 cenários), HTTP, Webhook, Sheets |

Modelo para cada projeto (baseado no Anexo V do edital): **Contexto → Evidências/dados → Solução → Resultado → Demonstração (vídeo)**.

## Formação
- Trilhas Inova 3: Automações com IA (300 h) + Empreendedorismo e Inovação (100 h). Ago–dez/2026, certificado de 400 h.

## Estrutura do repositório
```
portifolio/   página do portfólio (Next.js + Tailwind)
  src/          código da página (o conteúdo fica em src/conteudo.ts)
  public/       imagens dos projetos
contexto/     material de referência
  cursos/       edital e resumo dos cursos
  desafios/     enunciados dos desafios
```

## Como rodar a página
```bash
cd portifolio
npm install   # só na primeira vez
npm run dev   # http://localhost:3000
```

## Contexto do repositório
- [contexto/cursos/00-edital-trilhas3.md](contexto/cursos/00-edital-trilhas3.md): o que o edital pede
- [contexto/cursos/01-curso-1-processos-e-automacao.md](contexto/cursos/01-curso-1-processos-e-automacao.md)
- [contexto/cursos/02-curso-2-orquestracao-e-indicadores.md](contexto/cursos/02-curso-2-orquestracao-e-indicadores.md)
- [contexto/cursos/03-curso-3-apps-e-ia-generativa.md](contexto/cursos/03-curso-3-apps-e-ia-generativa.md)
- [contexto/desafios/](contexto/desafios/): enunciados dos desafios

