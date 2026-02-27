import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { LoginForm } from '@/components/auth/login-form';
import { Leaf } from 'lucide-react';

export default function LoginPage() {
  const loginBg = PlaceHolderImages.find((img) => img.id === 'login-background');

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      {loginBg && (
        <Image
          src={loginBg.imageUrl}
          alt={loginBg.description}
          fill
          className="object-cover"
          data-ai-hint={loginBg.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center text-center text-white">
        <div className="mb-8 flex items-center gap-3">
          <Leaf className="h-12 w-12 text-primary-foreground" />
          <h1 className="font-headline text-5xl font-bold tracking-tighter">
            Madurai GreenRoutes
          </h1>
        </div>
        <p className="max-w-md text-lg text-primary-foreground/80">
          A smarter, cleaner future for our city.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
