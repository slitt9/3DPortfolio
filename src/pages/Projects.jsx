import { projects } from '../constants';
import arrow from '../assets/icons/arrow.svg';
import CTA from '../components/CTA';

const Projects = () => {
    return (
        <section className="max-w-5xl mx-auto px-6 sm:px-16 min-h-screen flex flex-col justify-between pt-28">
            <div>
                <h1 className="head-text">
                    My <span className="blue-gradient_text font-semibold drop-shadow">Projects</span>
                </h1>
                <div className="mt-5 flex flex-col gap-3 text-slate-500">
                    <p>
                        A selection of my work in full-stack development, real-time games, and database systems.
                    </p>
                </div>
                <hr className="border-slate-200 mt-6 mb-10" />
                <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-8">
                    {projects.map((project) => (
                        <div
                            key={project.name}
                            className="w-full min-w-0 p-5 shadow-md rounded-xl"
                        >
                            <div className="mt-5">
                                <h2 className="font-semibold text-2xl font-poppins">{project.name}</h2>
                                <p className="mt-2 text-base leading-relaxed text-slate-600">{project.description}</p>
                                {project.technologies && (
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                        <span className="font-semibold">Built with: </span>
                                        {project.technologies.join(' · ')}
                                    </p>
                                )}
                            </div>
                            {project.iconUrl && (
                            <div className="mt-5 border border-gray-300 rounded-lg p-2">
                                <img
                                    src={project.iconUrl}
                                    alt={`${project.name} Screenshot`}
                                    className="w-4/5 mx-auto h-auto rounded-lg object-cover"
                                    loading="lazy"
                                    onError={(event) => { event.currentTarget.parentElement.hidden = true; }}
                                />
                            </div>
                            )}
                            {(project.link || project.liveLink) && (
                            <div className="mt-5 flex flex-col gap-2 font-poppins">
                                {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View ${project.name} on GitHub`}
                                    className="min-h-11 font-semibold text-blue-600 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 flex items-center gap-1"
                                >
                                    GitHub Link
                                    <img
                                        src={arrow}
                                        alt=""
                                        className="w-4 h-4 object-contain"
                                    />
                                </a>
                                )}
                                {project.liveLink && (
                                    <a
                                        href={project.liveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit ${project.name}`}
                                        className="min-h-11 font-semibold text-blue-600 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 flex items-center gap-1"
                                    >
                                        Live Link
                                        <img
                                            src={arrow}
                                            alt=""
                                            className="w-4 h-4 object-contain"
                                        />
                                    </a>
                                )}
                            </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col items-center py-6">
                <CTA />
            </div>
        </section>
    );
};

export default Projects;
