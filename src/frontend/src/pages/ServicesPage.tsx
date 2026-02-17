import ServiceCard from '@/components/services/ServiceCard';
import { Home, Building2, Wrench, Lightbulb, HardHat, Truck } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Home,
      title: 'Residential Construction',
      description:
        'From custom homes to multi-family developments, we bring your residential vision to life with quality craftsmanship and attention to detail.',
    },
    {
      icon: Building2,
      title: 'Commercial Building',
      description:
        'Expert construction services for offices, retail spaces, and industrial facilities. We deliver functional, efficient commercial spaces on time and within budget.',
    },
    {
      icon: Wrench,
      title: 'Renovation & Remodeling',
      description:
        'Transform existing spaces with our renovation expertise. We handle everything from minor updates to complete overhauls with minimal disruption.',
    },
    {
      icon: Lightbulb,
      title: 'Consulting Services',
      description:
        'Professional construction consulting to help you plan, budget, and execute your project successfully. Expert guidance from concept to completion.',
    },
    {
      icon: HardHat,
      title: 'Project Management',
      description:
        'Comprehensive project management services ensuring seamless coordination, quality control, and timely delivery of your construction project.',
    },
    {
      icon: Truck,
      title: 'Concrete & Transport',
      description:
        'Specialized concrete services and material transport solutions. We ensure quality materials arrive on time for uninterrupted project progress.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-page-header py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-5xl font-black leading-tight lg:text-6xl">OUR SERVICES</h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive construction solutions tailored to your needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
              WHAT WE OFFER
            </div>
            <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
              CONSTRUCTION SERVICES
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              We provide a full range of construction services to meet all your building needs, from initial planning to final delivery.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-card py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
              OUR PROCESS
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              A streamlined approach to deliver your project efficiently
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-black text-accent-foreground">
                1
              </div>
              <h3 className="mb-2 text-xl font-bold">Consultation</h3>
              <p className="text-sm text-muted-foreground">
                Free initial consultation to understand your vision and requirements
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-black text-accent-foreground">
                2
              </div>
              <h3 className="mb-2 text-xl font-bold">Planning</h3>
              <p className="text-sm text-muted-foreground">
                Detailed project planning, design, and budget estimation
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-black text-accent-foreground">
                3
              </div>
              <h3 className="mb-2 text-xl font-bold">Execution</h3>
              <p className="text-sm text-muted-foreground">
                Professional construction with regular updates and quality checks
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl font-black text-accent-foreground">
                4
              </div>
              <h3 className="mb-2 text-xl font-bold">Delivery</h3>
              <p className="text-sm text-muted-foreground">
                Final inspection, handover, and ongoing support
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
