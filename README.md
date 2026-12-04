# Pequenos Aprendizes

Cópia da página de vendas original, com o mesmo conteúdo, layout responsivo, efeitos e quatro botões de compra.

## Publicar

O site é estático: publique esta pasta em GitHub Pages (branch `main`, pasta `/ (root)`), Netlify, Vercel ou outro servidor estático. O arquivo de entrada é `index.html`. Não requer instalação ou build para publicar.

## Compra

Todos os botões encaminham ao checkout original:
https://pay.hotmart.com/H108180859P?off=rkvpy6ps&hotfeature=51

O pagamento e a entrega do PDF são realizados pela Hotmart. O repositório não processa pagamentos nem contém o PDF vendido. O checkout respondeu HTTP 200 na verificação; nenhuma transação foi efetuada.

## Recursos e manutenção

Imagens e CSS estão em `assets/`. A fonte Outfit é carregada pelo Google Fonts, com alternativa sans-serif. O CSS já foi gerado para produção. Para regenerá-lo após mudar classes:

```sh
npx --yes --package=tailwindcss@3.4.17 tailwindcss -i styles.input.css -o assets/styles.css --minify
```

Foram retirados apenas o redirecionamento HTTPS imposto pela hospedagem original e os scripts de analytics/launcher específicos da Hotmart Host. Os links de pagamento e seus parâmetros foram preservados.

Origem: https://marcelopgama96.hotmart.host/pequenos-aprendizes-kit-com-1-000-atividades-para-educacao-infantil-em-pdf-896266b9-46ad-42a1-8ea9-28873f2d08eb

## Galeria de atividades

A seção `#atividades` apresenta cinco páginas como imagens em uma grade fixa responsiva, respeitando as margens da página. As imagens ficam em `assets/atividades/`.

## Medição de visitas

Google Analytics: G-0NZ4FK8MVG, instalado diretamente, substituindo o contêiner GTM anterior. O Analytics mede visualizações e tempo de interação com a página em foco. O arquivo assets/analytics.js envia purchase_click para cliques no checkout (não confirma uma compra) e download_click para links de arquivos, caso sejam adicionados. Não há downloads na página atual. Os eventos personalizados omitem parâmetros de consulta e fragmentos dos links. Os relatórios ficam na conta do Analytics; não são salvos neste repositório.
