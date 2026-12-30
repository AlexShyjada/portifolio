/**
 * Estudo de caso. Para criar outro, copie rafa-andrade.ts, registre em index.ts e preencha `study` no projeto, em site.ts.
 * Nos textos, **negrito** e [link](https://…) funcionam em qualquer campo.
 */
/** `motion`: página com a mesma cena em movimento, posta por cima da imagem quando ela aparece na tela. */
export type Pic = { src: string; w: number; h: number; alt: string; motion?: string };

export type Block =
  | { t: 'p' | 'h3' | 'criterio'; text: string }
  | { t: 'ul' | 'ol'; items: string[] }
  /** Um código de cor na primeira coluna (#FFBF27) ganha uma amostra. */
  | { t: 'tabela'; legenda: string; head: string[]; rows: string[][] }
  | ({ t: 'imagem' } & Pic)
  /** Telas de celular em colunas que se movem. */
  | { t: 'mural'; bg: string; alt: string; shots: { src: string; w: number; h: number }[] }
  /** Faixas onduladas da Bahia Vessel, com o texto em movimento. */
  | { t: 'faixas'; src: string; alt: string }
  | { t: 'numeros'; items: { valor: string; texto: string }[] };

export type Study = {
  id: string;
  name: string;
  tag: string;
  lead: string;
  facts: { label: string; value: string }[];
  site?: { label: string; href: string };
  /** `video`: a capa em movimento, por cima da imagem, depois que a página carrega. */
  cover: Pic & { video?: { src: string; small: string } };
  /** Imagem de destaque, entre a capa e a primeira seção. */
  highlight?: Pic;
  sections: { id: string; title: string; blocks: Block[] }[];
};
