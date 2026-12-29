# Portifólio

Site de uma página, feito com [Astro](https://astro.build). O layout é inspirado em [jonasmilan.cc](https://jonasmilan.cc/); código, textos e ilustrações são próprios.

## Rodar

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run check    # confere os tipos
```

## Trocar as cores da marca

Edite `--brand-1` e `--brand-2` em `src/styles/tokens.css`. Os degradês e os tons de título são calculados a partir delas.

## Trocar o conteúdo

Todos os textos ficam em `src/data/site.ts`, menos os títulos das seções, que ficam em `src/components/`.
O que ainda é de exemplo está marcado com `PROVISÓRIO`:

- contato e redes sociais
- projetos
- clientes e depoimentos
- fotos e números
- respostas das dúvidas frequentes

## Fontes

Manrope e Geist Pixel, ambas sob a SIL Open Font License.
