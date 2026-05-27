'use client';

import AutoScroll from 'embla-carousel-auto-scroll';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { testimonials } from '@/features/ginte-pet/content/testimonials';

type Testimonial = (typeof testimonials)[number];

type TestimonialsCarouselProps = {
  items: ReadonlyArray<Testimonial>;
  direction: 'forward' | 'backward';
  speed?: number;
};

export function TestimonialsCarousel({ items, direction, speed = 1 }: TestimonialsCarouselProps) {
  return (
    <Carousel
      opts={{
        loop: true,
        align: 'start',
        dragFree: true,
        watchDrag: false,
      }}
      plugins={[
        AutoScroll({
          playOnInit: true,
          speed,
          direction,
          stopOnInteraction: false,
          stopOnMouseEnter: true,
        }),
      ]}
      className="w-full"
    >
      <CarouselContent className="-ml-4">
        {items.map((t) => (
          <CarouselItem key={t.id} className="basis-[20rem] pl-4 md:basis-[24rem]">
            <TestimonialCard testimonial={t} />
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card className="bg-card/80 supports-backdrop-filter:bg-card/60 h-full backdrop-blur-sm">
      <CardContent>
        <blockquote className="text-foreground text-base/relaxed">“{testimonial.quote}”</blockquote>
      </CardContent>
      <CardFooter className="gap-3">
        <Avatar className="size-10">
          <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
            {testimonial.name[0]}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="text-foreground text-sm font-semibold">{testimonial.name}</span>
          <span className="text-muted-foreground/80 font-mono text-xs tracking-[0.15em] uppercase">
            {testimonial.company}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
