import { Shield, Users, Target, Zap } from 'lucide-react';

export default function ValuesSection() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description:
        'We conduct business with honesty, transparency, and ethical practices. Our word is our bond, and we stand behind every project we undertake.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description:
        'Success comes from working together. We foster strong partnerships with clients, suppliers, and team members to achieve exceptional results.',
    },
    {
      icon: Target,
      title: 'Quality',
      description:
        'We never compromise on quality. From materials to workmanship, we maintain the highest standards in every aspect of our construction projects.',
    },
    {
      icon: Zap,
      title: 'Innovation',
      description:
        'We embrace new technologies and methods to improve efficiency, sustainability, and outcomes. Innovation drives us to continuously improve.',
    },
  ];

  return (
    <section className="py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-block rounded-sm bg-accent/10 px-4 py-2 text-sm font-bold text-accent">
            OUR VALUES
          </div>
          <h2 className="mb-4 text-4xl font-black leading-tight lg:text-5xl">
            WHAT DRIVES US
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Our core values guide every decision we make and every project we deliver
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="space-y-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-sm bg-accent/10">
                  <Icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
