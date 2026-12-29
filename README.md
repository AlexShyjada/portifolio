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

Edite `--brand-1` e `--brand-2` em `src/app/styles/tokens.css`. Os degradês e os tons de título são calculados a partir delas. Os valores atuais são os do site de referência.

## Trocar o conteúdo

Os textos das listas ficam em `src/data/site.ts`. Os títulos das seções ficam em `src/components/`.
O que ainda é de exemplo está marcado com `PROVISÓRIO`:

- contato, redes sociais e páginas legais
- projetos
- clientes e depoimentos
- fotos e números
- respostas das dúvidas frequentes

## Logotipo

O logotipo fica em `src/components/Wordmark.tsx` e o ícone da aba em `src/app/icon.svg`.

## Fontes e ícones

Manrope e Geist Pixel, ambas sob a SIL Open Font License. Ícones do Lucide (ISC) e do Simple Icons (CC0).

## Navegar no site

Em `src/data/site.ts`, preencha `site` no projeto para mostrar o botão "Navegar no site". Aceita o endereço de um site no ar ou de uma pasta em `public/`, como `/exemplos/portal/index.html`. O site só carrega depois do clique. Alguns sites externos bloqueiam a exibição dentro de outros: teste antes de publicar.
