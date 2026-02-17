import ProjectCard from '@/components/projects/ProjectCard';

export default function ProjectsPage() {
  const projects = [
    {
      title: 'Modern Office Complex',
      description:
        'A state-of-the-art 5-story office building featuring sustainable design, modern amenities, and flexible workspace solutions. Completed in 2025.',
      category: 'Commercial',
    },
    {
      title: 'Luxury Residential Estate',
      description:
        'Premium residential development with 20 custom homes featuring contemporary architecture, smart home technology, and eco-friendly materials.',
      category: 'Residential',
    },
    {
      title: 'Downtown Retail Center',
      description:
        'Mixed-use development combining retail spaces, restaurants, and entertainment venues in the heart of the city. A landmark project completed on schedule.',
      category: 'Commercial',
    },
    {
      title: 'Historic Building Renovation',
      description:
        'Careful restoration and modernization of a century-old building, preserving its historic character while adding modern functionality and safety features.',
      category: 'Renovation',
    },
    {
      title: 'Industrial Warehouse Facility',
      description:
        'Large-scale warehouse and distribution center with advanced logistics systems, climate control, and efficient loading infrastructure.',
      category: 'Industrial',
    },
    {
      title: 'Community Recreation Center',
      description:
        'Multi-purpose community facility featuring sports courts, swimming pool, fitness center, and meeting spaces. Built to serve the local community.',
      category: 'Public',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-page-header py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-5xl font-black leading-tight lg:text-6xl">OUR PROJECTS</h1>
            <p className="text-lg text-muted-foreground">
              Showcasing our commitment to excellence and quality
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
              PORTFOLIO
            </div>
            <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
              FEATURED PROJECTS
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Explore some of our recent projects that demonstrate our expertise and commitment to delivering exceptional results.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                category={project.category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
              PROJECT STATISTICS
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Numbers that speak to our experience and success
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mb-2 text-5xl font-black text-accent">850+</div>
              <div className="text-sm font-medium text-muted-foreground">Completed Projects</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-5xl font-black text-accent">100%</div>
              <div className="text-sm font-medium text-muted-foreground">On-Time Delivery</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-5xl font-black text-accent">500+</div>
              <div className="text-sm font-medium text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-5xl font-black text-accent">25+</div>
              <div className="text-sm font-medium text-muted-foreground">Industry Awards</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
