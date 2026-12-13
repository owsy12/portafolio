import Image from 'next/image';
import { imageSize } from '@/lib/images';

type Props = { src: string; alt: string; sizes: string; priority?: boolean; pixel?: boolean; label?: string; className?: string };

/** Captura dentro de una ventana de escritorio con los tres botones de macOS. */
export function WindowFrame({ src, alt, sizes, priority, pixel, label, className = '' }: Props) {
  const s = imageSize(src);
  return (
    <figure className={`window ${className}`}>
      <div className="window-bar" aria-hidden="true">
        <i /><i /><i />
        {label && <span className="ml-2 truncate font-mono text-[0.62rem] text-[#a1a1a6]">{label}</span>}
      </div>
      <Image
        src={src}
        alt={alt}
        width={s.w}
        height={s.h}
        sizes={sizes}
        priority={priority}
        className={`block h-auto w-full ${pixel ? 'pixelated' : ''}`}
      />
    </figure>
  );
}

/** Captura móvil dentro de un marco de teléfono. */
export function PhoneFrame({ src, alt, sizes, priority, className = '' }: Props) {
  const s = imageSize(src);
  return (
    <figure className={`phone ${className}`}>
      <div>
        <Image src={src} alt={alt} width={s.w} height={s.h} sizes={sizes} priority={priority} className="block h-auto w-full" />
      </div>
    </figure>
  );
}
