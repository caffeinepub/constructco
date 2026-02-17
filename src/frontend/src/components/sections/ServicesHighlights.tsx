import { Card, CardContent } from '@/components/ui/card';
import { Home, Building2, Wrench, Lightbulb } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

export default function ServicesHighlights() {
  const services = [
    {
      icon: Home,
      title: 'Residential',
      description: 'Custom homes and multi-family developments built with precision and care.',
    },
    {
      icon: Building2,
      title: 'Commercial',
      description: 'Office buildings, retail spaces, and industrial facilities delivered on time.',
    },
    {
      icon: Wrench,
      title: 'Renovation',
      description: 'Transform existing spaces with expert renovation and remodeling services.',
    },
    {
      icon: Lightbulb,
      title: 'Consulting',
      description: 'Professional guidance from concept to completion for your project success.',
    },
  ];

  return (
    <section className="bg-services py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
            WHAT WE DO
          </div>
          <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
            OUR SERVICES
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Comprehensive construction solutions tailored to meet your specific needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-accent/20 transition-all hover:border-accent/40 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                    <Icon className="h-7 w-7 text-accent" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline" className="font-bold">
            <Link to="/services">VIEW ALL SERVICES</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
