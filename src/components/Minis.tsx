import leves from '@/data/leves.json';

/** Miniaturas embutidas na página: aparecem na hora, no fundo de cada imagem, até a versão nítida chegar e cobrir. Não mudam o tamanho de nada. */
export function Minis({ srcs }: { srcs: (string | undefined)[] }) {
  const all = leves as Record<string, { mini: string }>;
  const css = [...new Set(srcs)].map((s) => s && all[s]?.mini && `img[src$="${s.split('/').slice(2).join('/')}"]{background-image:url(data:image/webp;base64,${all[s].mini})}`).filter(Boolean).join('');
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
