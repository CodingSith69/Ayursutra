import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const landingImage = PlaceHolderImages.find(p => p.id === 'landing-hero');

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
            A New Path to Wellness
          </h1>
          <p className="text-lg text-muted-foreground">
            PanchaSched simplifies the Panchakarma journey for practitioners and
            patients, offering seamless scheduling and real-time progress
            tracking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="group">
              <Link href="/practitioner">
                Practitioner Portal <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="group">
              <Link href="/patient/1">
                Patient Portal <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
          {landingImage && (
            <Image
              src={landingImage.imageUrl}
              alt={landingImage.description}
              width={600}
              height={400}
              className="rounded-xl shadow-2xl object-cover"
              data-ai-hint={landingImage.imageHint}
            />
          )}
        </div>
      </div>
    </div>
  );
}
