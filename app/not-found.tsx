import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[64dvh] max-w-[44rem] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="display-l mt-3">Aquí no hay <span className="accent-serif">nada</span>.</h1>
      <p className="lead mt-4">Puede que el enlace esté mal escrito o que la página ya no exista.</p>
      <p className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Ir al inicio</Link>
        <Link href="/proyectos" className="btn btn-ghost">Ver proyectos</Link>
      </p>
    </div>
  );
}
