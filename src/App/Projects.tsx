import './Projects.css'
import AtmosphereRenderingImage from '/projects/atmosphere_rendering.png'
import HybridRendererImage from '/projects/hybrid_renderer.png'

interface ProjectDescription {
    name: string,
    url: string,
    description: string[],
    image?: string,
}

const PROJECT_LIST: ProjectDescription[] = [
    {
        name: "Atmosphere Rendering",
        url: "https://github.com/nemjit001/atmosphere-rendering",
        description: [
            `This project is a custom HLSL based implementation of Unreal Engine's atmosphere rendering pipeline described in
            the paper "A Scalable and Production Ready Sky and Atmosphere Rendering Technique" by Sébastien Hillaire (2020)`,
            `I wanted to learn about atmospheric scattering models and skybox rendering with a dynamic time of day.`,
            `I read multiple papers on sky and atmosphere rendering, and referenced sources on raymarching.`,
            `By using an existing R&D graphics framework, I implemented an accurate, production-ready, real-time sky atmosphere model in a time frame of 2 weeks.
            The result is an atmospheric scattering model with support for atmospheric attenuation of surface colors.`,
            `The render pipeline runs in real-time at 0.4ms per frame @ 1280x720 on an RTX 3080.`
        ],
        image: AtmosphereRenderingImage
    },
    {
        name: "Hybrid Renderer",
        url: "https://github.com/nemjit001/hybrid-renderer",
        description: [
            `During my Master's I got the opportunity to do a small project for personal research in a time frame of 3 months.`,
            `I wanted to learn about how a deferred shading pipeline could be combined with ray traced direct illumination,
            and how dithered LoD blending for meshes could be adjusted to work with a rasterized G-Buffer.`,
            `I implemented a custom rendering framework with hardware ray tracing support and a G-Buffer pass for deferred lighting.
            I added support for ray traced direct illumination using the Vulkan hardware ray tracing extensions.
            To validate my rasterized output, I implemented a naive reference path tracer.`,
            `By working closely with my supervisor and continuously keeping the work scope in check, the project was delivered in a time frame of 3 months.
            The final renderer supports stochastic sampling of 2 G-Buffers with direct ray traced illumination and temporal accumulation.`,
            `The render pipeline runs in real-time at 13.2ms per frame @ 1280x720 on an RTX 3080, with full BLAS/TLAS rebuilds each frame for 400 mesh entities.`
        ],
        image: HybridRendererImage
    },
]

function ProjectEntry(idx: number, project: ProjectDescription) {
    return (
        <div key={idx} className='project'>
            <div className='project-key-art'>
                { project.image !== undefined && <img src={project.image} role='none'/> }
                <a href={project.url}>{project.url}</a>
            </div>
            <div>
                <h3>{project.name}</h3>
                { project.description.map((content, idx) => <p key={idx}>{content}</p>) }
            </div>
        </div>
    );
}

function Projects() {
    return (
        <>
            <h2>Graphics Projects</h2>
            <hr />
            <section className='projects'>
                { PROJECT_LIST.map((project, id) => ProjectEntry(id, project)) }
            </section>
        </>
    );
}

export default Projects;
