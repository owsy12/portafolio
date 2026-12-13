import type { Metadata } from 'next';
import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/ProjectCard';
import { ProjectFilter } from '@/components/ProjectFilter';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Proyectos de software de Oswaldo Cobos: trabajo pagado para un cliente, proyectos propios y proyectos en equipo, varios con demo.',
  alternates: { canonical: '/proyectos' },
};

const FILTERS = ['Con demo', 'Cliente real', 'Web', 'Escritorio', 'Backend', 'Personal', 'Académico'];

export default function ProjectsPage() {
  const items = projects.map((p, i) => ({
    slug: p.slug,
    tags: [...p.categories, ...(p.demo ? ['Con demo'] : [])],
    node: <ProjectCard project={p} headingLevel={2} priority={i < 2} />,
  }));
  return (
    <div className="container-x pb-28 pt-14 sm:pt-20">
      <header className="max-w-[46rem]">
        <p className="eyebrow">Proyectos</p>
        <h1 className="display-l mt-2">Todo lo que vale la pena <span className="accent-serif">enseñar</span>.</h1>
        <p className="lead mt-4">
          En cada página explico qué parte hice yo y cómo se puede comprobar. Los que tienen demo se prueban en el navegador.
        </p>
      </header>
      <div className="mt-10">
        <ProjectFilter filters={FILTERS} items={items} />
      </div>
    </div>
  );
}
