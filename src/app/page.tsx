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
import { ArrowRight, LogIn, UserPlus } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const landingImage = PlaceHolderImages.find(p => p.id === 'landing-hero');

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
            A New Path to Wellness
          </h1>
          <p className="text-lg text-muted-foreground">
            PanchaSched simplifies the Panchakarma journey, connecting practitioners and
            patients with seamless scheduling and progress tracking.
          </p>
           <div className="grid sm:grid-cols-2 gap-6">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="font-headline">For Patients</CardTitle>
                <CardDescription>
                  Register and manage your therapy journey.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                 <Button asChild>
                  <Link href="/patient/register">
                    <UserPlus />
                    Register Now
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/login?role=patient">
                    <LogIn />
                    Patient Login
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <CardTitle className="font-headline">For Practitioners</CardTitle>
                <CardDescription>
                  Onboard your center and manage patients.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                 <Button asChild>
                  <Link href="/practitioner/register">
                    <UserPlus />
                    Register Your Center
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/login?role=practitioner">
                    <LogIn />
                    Practitioner Login
                  </Link>
                </Button>
              </CardContent>
            </Card>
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
