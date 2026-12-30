# Portifólio

Site de uma página, feito com [Next.js](https://nextjs.org) e exportado como site estático. O design segue as medidas de [jonasmilan.cc](https://jonasmilan.cc/); código, textos e ilustrações são próprios.

## Rodar

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # gera out/
npm run check    # confere os tipos (rode dev ou build antes, na primeira vez)
```

## Trocar as cores da marca

Edite `--brand-1` e `--brand-2` em `src/app/styles/tokens.css`. Os degradês e os tons de título são calculados a partir delas.

## Trocar o conteúdo

Os textos das listas ficam em `src/data/site.ts`. Os títulos das seções ficam em `src/components/`.
Só entram informações reais. O que ainda não existe fica vazio e não aparece: fotos em `about.photos`, WhatsApp e e-mail em `person`.

## Logotipo

O logotipo fica em `src/components/Wordmark.tsx` e o ícone da aba em `src/app/icon.svg`.

## Fontes e ícones

Manrope e Geist Pixel, ambas sob a SIL Open Font License. Ícones do Lucide (ISC) e do Simple Icons (CC0).

## Navegar no site

Em `src/data/site.ts`, preencha `site` no projeto para mostrar o botão "Navegar no site". Aceita um site no ar ou uma pasta em `public/`, como `/projetos/alfa/index.html`. O site só carrega depois do clique, e o endereço `/#projeto-alfa` abre a tela direto.

Para os comentários à direita, preencha `notes`, como em `src/data/alfa.json`. No site, marque cada seção com `data-nota="id"`, usando o mesmo `id` do comentário, e inclua `public/projetos/notas.js`. A navegação e os comentários existem a partir de 1024 px. Em telas menores, o projeto mostra as capturas de `shots`.

Alguns sites externos bloqueiam a exibição dentro de outros: teste antes de publicar.

## Publicar

A Cloudflare Pages publica a ramificação `main` a cada mudança: comando `npm run build`, pasta `out`, Node 24 (`.node-version`). O endereço definitivo fica em `metadataBase` (`src/app/layout.tsx`), em `public/sitemap.xml` e em `public/robots.txt`. O `public/_headers` mantém o endereço provisório e as cópias dos sites fora do Google.
