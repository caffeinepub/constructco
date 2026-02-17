import { Card, CardContent } from '@/components/ui/card';
import ValuesSection from '@/components/sections/ValuesSection';
import { Target, Eye, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-page-header py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-5xl font-black leading-tight lg:text-6xl">ABOUT US</h1>
            <p className="text-lg text-muted-foreground">
              Building excellence and trust since 1984
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <div className="inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
                OUR STORY
              </div>
              <h2 className="text-4xl font-black leading-tight lg:text-5xl">
                BUILDING DREAMS INTO REALITY
              </h2>
              <p className="text-muted-foreground">
                Founded in 1984, ConstructCo has grown from a small local contractor to one of the region's most trusted construction companies. Our journey has been built on a foundation of quality craftsmanship, innovative solutions, and unwavering commitment to our clients.
              </p>
              <p className="text-muted-foreground">
                With over four decades of experience, we've successfully completed more than 850 projects ranging from residential homes to large-scale commercial developments. Our team of certified professionals brings expertise, dedication, and passion to every project we undertake.
              </p>
              <p className="text-muted-foreground">
                We believe in sustainable building practices and use cutting-edge technology to deliver projects that not only meet but exceed expectations. Our commitment to excellence has earned us numerous industry awards and, most importantly, the trust of our clients.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <Target className="mb-4 h-12 w-12 text-accent" />
                  <h3 className="mb-2 text-xl font-bold">Our Mission</h3>
                  <p className="text-sm text-muted-foreground">
                    To deliver exceptional construction solutions that transform visions into reality while maintaining the highest standards of quality and safety.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <Eye className="mb-4 h-12 w-12 text-accent" />
                  <h3 className="mb-2 text-xl font-bold">Our Vision</h3>
                  <p className="text-sm text-muted-foreground">
                    To be the leading construction company recognized for innovation, sustainability, and creating lasting value for our clients and communities.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <Award className="mb-4 h-12 w-12 text-accent" />
                  <h3 className="mb-2 text-xl font-bold">Excellence</h3>
                  <p className="text-sm text-muted-foreground">
                    We strive for excellence in every aspect of our work, from planning and design to execution and delivery.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-accent/20">
                <CardContent className="p-6">
                  <Users className="mb-4 h-12 w-12 text-accent" />
                  <h3 className="mb-2 text-xl font-bold">Team Spirit</h3>
                  <p className="text-sm text-muted-foreground">
                    Our success is built on collaboration, respect, and the collective expertise of our talented team.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <ValuesSection />

      {/* Why Choose Us */}
      <section className="bg-card py-20">
        <div className="container">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
              WHY CHOOSE CONSTRUCTCO
            </h2>
            <p className="text-muted-foreground">
              We combine experience, expertise, and innovation to deliver outstanding results
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                <span className="text-2xl font-black text-accent">01</span>
              </div>
              <h3 className="text-xl font-bold">Proven Track Record</h3>
              <p className="text-muted-foreground">
                Over 850 successfully completed projects with 100% client satisfaction rate.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                <span className="text-2xl font-black text-accent">02</span>
              </div>
              <h3 className="text-xl font-bold">Expert Team</h3>
              <p className="text-muted-foreground">
                Certified professionals with decades of combined experience in construction.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                <span className="text-2xl font-black text-accent">03</span>
              </div>
              <h3 className="text-xl font-bold">Quality Materials</h3>
              <p className="text-muted-foreground">
                We use only premium materials from trusted suppliers to ensure durability.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                <span className="text-2xl font-black text-accent">04</span>
              </div>
              <h3 className="text-xl font-bold">On-Time Delivery</h3>
              <p className="text-muted-foreground">
                We respect deadlines and deliver projects on schedule, every time.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                <span className="text-2xl font-black text-accent">05</span>
              </div>
              <h3 className="text-xl font-bold">Safety First</h3>
              <p className="text-muted-foreground">
                Strict adherence to safety protocols to protect our team and your property.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-accent/10">
                <span className="text-2xl font-black text-accent">06</span>
              </div>
              <h3 className="text-xl font-bold">Competitive Pricing</h3>
              <p className="text-muted-foreground">
                Fair, transparent pricing with no hidden costs or surprise charges.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
