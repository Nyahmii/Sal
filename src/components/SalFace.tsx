import salUrl from '../assets/sal.svg';

/** Sal, a little white flower. Decorative wherever it is shown. */
export default function SalFace({ size = 32, className = '' }: { size?: number; className?: string }) {
  return <img src={salUrl} alt="" width={size} height={size} draggable={false} className={`shrink-0 ${className}`} />;
}
