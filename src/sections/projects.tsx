import Section from "../components/section";

export interface Project {
    title: string;
    category: "Web Apps" | "Templates";
    description: string;
    image?: string;
    mark?: string;
    markClass?: string;
    href?: string;
    status: "live" | "coming-soon";
}

export const projects: Project[] = [
    {
        title: "Akiba",
        category: "Web Apps",
        description:
            "A finance coordination platform that helps groups organise events and achieve shared financial goals with convenience and transparency.",
        mark: "A",
        markClass: "bg-[#005655] text-white",
        href: "https://akiba-kappa.vercel.app/",
        status: "live",
    },
    {
        title: "Smart till",
        category: "Web Apps",
        description:
            "A payment accountability and shift reconciliation platform built for petrol station teams using M-PESA Tills.",
        mark: "ST",
        markClass: "bg-[#005655] text-[#C9F003]",
        href: "https://smart-till-omega.vercel.app/",
        status: "live",
    },
    {
        title: "Xnet",
        category: "Web Apps",
        description:
            "A new web application currently in development. More details will be shared soon.",
        mark: "X",
        markClass: "bg-slate-900 text-white",
        status: "coming-soon",
    },
    {
        title: "Globe Technologies",
        category: "Templates",
        description:
            "An innovation company being developed to research, develop and commercialize ideas into products, services and intellectual properties.",
        image: "/assets/globe.png",
        href: "https://globe-rosy-two.vercel.app/",
        status: "live",
    },
    {
        title: "Darmian Kingston",
        category: "Templates",
        description:
            "A premium digital presence for celebrities and public figures, showcasing their personal brand, achievements, projects and exclusive content.",
        image: "/assets/darmian-kingston.png",
        href: "https://darmian-kingston.vercel.app/",
        status: "live",
    },
    {
        title: "Alora Kitchen",
        category: "Templates",
        description:
            "A refined restaurant website designed to showcase culinary excellence, seasonal offerings, reservations and memorable dining experiences.",
        image: "/assets/alora-kitchen.png",
        href: "https://alora-kitchen.vercel.app/",
        status: "live",
    },
    {
        title: "Summit Properties",
        category: "Templates",
        description:
            "A modern real estate website designed to simplify the discovery of premium properties and unlock exceptional investment opportunities.",
        image: "/assets/summit-properties.png",
        href: "https://summit-properties-eight.vercel.app/",
        status: "live",
    },
];

export function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group h-full overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full bg-gray-100 object-cover"
                    loading="lazy"
                />
            ) : (
                <div className={`flex aspect-video w-full items-center justify-center ${project.markClass ?? "bg-gray-100 text-gray-800"}`}>
                    <span className="text-5xl font-semibold tracking-tight">{project.mark}</span>
                </div>
            )}

            <div className="p-5">
                <p className="inline-flex w-fit items-center rounded-full border border-indigo-200 bg-indigo-50 px-2 py-1 text-[9px] font-medium tracking-wide text-gray-800">
                    {project.category}
                </p>

                <h3 className="mt-3 text-sm font-medium uppercase text-indigo-600">
                    {project.title}
                </h3>

                <p className="mt-2 text-sm/6 text-gray-600">
                    {project.description}
                </p>

                {project.status === "live" && project.href && (
                    <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center rounded-lg border border-indigo-600 px-4 py-2 text-sm text-indigo-600 transition hover:bg-indigo-50"
                    >
                        Visit project
                    </a>
                )}

                {project.status === "coming-soon" && (
                    <span className="mt-4 inline-flex items-center rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-500">
                        Coming soon
                    </span>
                )}
            </div>
        </article>
    );
}

function ProjectCategory({
    title,
    items,
}: {
    title: string;
    items: Project[];
}) {
    return (
        <div className="w-full">
            <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-800">
                    {title}
                </h3>
                <span className="text-xs text-gray-400">
                    {String(items.length).padStart(2, "0")}
                </span>
            </div>
            <div className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                {items.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    );
}

export default function ProjectsSection() {
    const webApps = projects.filter((project) => project.category === "Web Apps").slice(0, 2);
    const templates = projects.filter((project) => project.category === "Templates").slice(0, 2);

    return (
        <Section id="projects" title="Projects">
            <div className="flex w-full flex-col gap-10">
                <ProjectCategory title="Web Apps" items={webApps} />
                <ProjectCategory title="Templates" items={templates} />
                <div className="flex justify-end">
                    <a
                        href="/projects"
                        className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:gap-3 hover:text-indigo-700"
                    >
                        See all projects <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </Section>
    );
}
