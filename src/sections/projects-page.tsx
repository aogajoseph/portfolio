import Footer from "../components/footer";
import LenisScroll from "../components/lenis";
import Section from "../components/section";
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
            <div className="mb-6 border-b border-gray-200 pb-4">
                <h2 className="text-base font-semibold uppercase tracking-wide text-gray-900">
                    {title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                    {description}
                </p>
            </div>
            <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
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
        <main className="min-h-screen max-md:px-4">
            <LenisScroll />
            <Section id="all-projects" title="All Projects">
                <div className="flex w-full flex-col gap-14">
                    <ProjectCategory
                        title="Web Apps"
                        description="Applications and digital products built to solve practical problems."
                        items={webApps}
                    />
                    <ProjectCategory
                        title="Templates"
                        description="Website concepts and reusable digital experiences across different industries."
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
            </Section>
            <Footer />
        </main>
    );
}
