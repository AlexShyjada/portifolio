/** O navegador escolhe entre a imagem inteira e a metade dela (-m.webp), feita por scripts/leves.mjs. `w` é a largura da imagem inteira. */
export const sized = (src: string, w: number, sizes: string) => ({
  sizes,
  srcSet: `${src.replace(/\.webp$/, '-m.webp')} ${Math.round(w / 2)}w, ${src} ${w}w`,
  src,
});

/** A capa do estudo; a passagem do carrossel usa a mesma escolha, para não baixar duas versões. */
export const coverSized = (src: string) => sized(src, 2400, '(min-width: 1200px) 1510px, 100vw');
