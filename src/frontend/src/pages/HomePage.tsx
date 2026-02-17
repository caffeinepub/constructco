import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import ServicesHighlights from '@/components/sections/ServicesHighlights';
import { ArrowRight, CheckCircle2, Award, Users, Clock } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-[600px] items-center justify-center overflow-hidden bg-hero lg:min-h-[700px]">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/assets/generated/construction-hero-bg.dim_1920x900.jpg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        </div>

        <div className="container relative z-10 py-20">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-black leading-tight tracking-tight text-foreground lg:text-7xl">
              BUILD YOUR
              <span className="block text-accent">DREAM</span>
            </h1>
            <p className="text-lg text-muted-foreground lg:text-xl">
              We offer free consultation and the best project management for your ideas. 100% delivery guaranteed.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="text-base font-bold">
                <Link to="/contact">
                  GET STARTED <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-base font-bold">
                <Link to="/services">OUR SERVICES</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-card py-12">
        <div className="container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-accent">40+</div>
              <div className="text-sm font-medium text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-accent">850+</div>
              <div className="text-sm font-medium text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-accent">100%</div>
              <div className="text-sm font-medium text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="mb-2 text-4xl font-black text-accent">50+</div>
              <div className="text-sm font-medium text-muted-foreground">Expert Team</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <div className="inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
                ABOUT CONSTRUCTCO
              </div>
              <h2 className="text-4xl font-black leading-tight lg:text-5xl">
                WE ARE THE EXPERT ON THIS FIELD BETTER BUILDING SOLUTIONS SINCE 1984
              </h2>
              <p className="text-muted-foreground">
                We are committed to building a sustainable future by fostering a collaborative spirit that creates exceptional experiences, balanced relationships, and enhances a purposely built environment.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                  <span className="text-muted-foreground">Expert team of certified professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                  <span className="text-muted-foreground">Quality materials and modern equipment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                  <span className="text-muted-foreground">On-time delivery and budget management</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                  <span className="text-muted-foreground">Comprehensive warranty and support</span>
                </li>
              </ul>
              <Button asChild size="lg" className="font-bold">
                <Link to="/about">
                  LEARN MORE <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-4">
                <div className="aspect-square overflow-hidden rounded-sm bg-muted">
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent/20 to-accent/5">
                    <Award className="h-20 w-20 text-accent" />
                  </div>
                </div>
                <div className="rounded-sm bg-card p-6 shadow-sm">
                  <Users className="mb-3 h-10 w-10 text-accent" />
                  <h3 className="mb-2 font-bold">Expert Team</h3>
                  <p className="text-sm text-muted-foreground">
                    Certified professionals with decades of experience
                  </p>
                </div>
              </div>
              <div className="space-y-4 sm:mt-8">
                <div className="rounded-sm bg-card p-6 shadow-sm">
                  <Clock className="mb-3 h-10 w-10 text-accent" />
                  <h3 className="mb-2 font-bold">On-Time Delivery</h3>
                  <p className="text-sm text-muted-foreground">
                    100% delivery guaranteed on schedule
                  </p>
                </div>
                <div className="aspect-square overflow-hidden rounded-sm bg-muted">
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent/5 to-accent/20">
                    <CheckCircle2 className="h-20 w-20 text-accent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlights */}
      <ServicesHighlights />

      {/* CTA Section */}
      <section className="bg-cta py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-4xl font-black leading-tight lg:text-5xl">
              READY TO START YOUR PROJECT?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Get in touch with us today for a free consultation and quote. Let's build something amazing together.
            </p>
            <Button asChild size="lg" className="text-base font-bold">
              <Link to="/contact">
                CONTACT US NOW <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
