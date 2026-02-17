import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
}

export default function ProjectCard({ title, description, category }: ProjectCardProps) {
  return (
    <Card className="border-accent/20 transition-all hover:border-accent/40 hover:shadow-lg">
      <CardHeader>
        <div className="mb-2">
          <Badge variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">
            {category}
          </Badge>
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
