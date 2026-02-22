import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Sun, Lightbulb } from 'lucide-react';

interface PlantCareInfoProps {
  water: string;
  sunlight: string;
  careTips: string;
}

export default function PlantCareInfo({ water, sunlight, careTips }: PlantCareInfoProps) {
  return (
    <Card className="bg-accent/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Lightbulb className="h-5 w-5 text-primary" />
          Plant Care Guide
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <div className="rounded-full bg-blue-100 dark:bg-blue-900 p-2">
            <Droplets className="h-5 w-5 text-blue-600 dark:text-blue-300" />
          </div>
          <div>
            <h4 className="font-semibold mb-1">Watering</h4>
            <p className="text-sm text-muted-foreground">{water}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="rounded-full bg-yellow-100 dark:bg-yellow-900 p-2">
            <Sun className="h-5 w-5 text-yellow-600 dark:text-yellow-300" />
          </div>
          <div>
            <h4 className="font-semibold mb-1">Sunlight</h4>
            <p className="text-sm text-muted-foreground">{sunlight}</p>
          </div>
        </div>
        <div className="pt-2 border-t">
          <h4 className="font-semibold mb-2">Care Tips</h4>
          <p className="text-sm text-muted-foreground">{careTips}</p>
        </div>
      </CardContent>
    </Card>
  );
}
