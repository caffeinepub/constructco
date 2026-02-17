import { Card, CardContent } from '@/components/ui/card';
import { type LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <Card className="border-accent/20 transition-all hover:border-accent/40 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-sm bg-accent/10">
          <Icon className="h-8 w-8 text-accent" />
        </div>
        <h3 className="mb-3 text-xl font-bold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
