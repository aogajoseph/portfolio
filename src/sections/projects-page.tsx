import Footer from "../components/footer";
import LenisScroll from "../components/lenis";
import { ProjectCard, projects } from "./projects";

function ProjectCategory({
    title,
    description,
    items,
}: {
    title: string;
    description: string;
    items: typeof projects;
}) {
    return (
        <section className="w-full">
            <div className="mb-5">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-800">
                    {title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                    {description}
                </p>
                <div aria-hidden="true" className="mt-3 h-1 w-10 rounded-full bg-indigo-600" />
            </div>
            <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </section>
    );
}

export default function ProjectsPage() {
    const webApps = projects.filter((project) => project.category === "Web Apps");
    const templates = projects.filter((project) => project.category === "Templates");

    return (
        <main className="min-h-screen px-4">
            <LenisScroll />
            <div className="mx-auto mt-16 w-full max-w-7xl">
                <header className="mb-12 flex items-center justify-between gap-4 border-b border-gray-200 pb-5">
                    <h1 className="text-xl font-medium text-gray-900">
                        All Projects
                    </h1>
                    <a
                        href="/"
                        className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
                    >
                        <span aria-hidden="true">←</span> Back to home
                    </a>
                </header>

                <div className="flex w-full flex-col gap-14">
                    <ProjectCategory
                        title="Web Apps"
                        description="Digital platforms that solve practical problems."
                        items={webApps}
                    />
                    <ProjectCategory
                        title="Templates"
                        description="Reusable website concepts for different industries."
                        items={templates}
                    />
                    <div className="flex justify-start">
                        <a
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:gap-3 hover:text-indigo-700"
                        >
                            <span aria-hidden="true">←</span> Back to home
                        </a>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
