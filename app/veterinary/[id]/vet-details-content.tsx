'use client';

import Image from 'next/image';
import Link from 'next/link';
import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  MessageCircle,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PhotoGallery } from '@/components/modal';
import type { Veterinary } from '@/types';
import { vetDetails } from '@/mock/content';

interface VetDetailsContentProps {
  vet: Veterinary;
}

export function VetDetailsContent({ vet }: VetDetailsContentProps) {
  const whatsappUrl = `https://wa.me/${vet.whatsapp}?text=${encodeURIComponent(
    vetDetails.contactInfo.whatsappMessage
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back Button */}
      <Link 
        href="/search" 
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        {vetDetails.backButton}
      </Link>

      {/* Photo Gallery */}
      <PhotoGallery photos={vet.photos} mainPhoto={vet.mainPhoto} name={vet.name} />

      {/* Content Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{vet.name}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                {/* Rating */}
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">{vet.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground">({vet.reviewCount} reviews)</span>
                </div>
                {/* Status */}
                {vet.isOpen ? (
                  <Badge className="bg-green-500 text-white">{vetDetails.openNow}</Badge>
                ) : (
                  <Badge variant="secondary">{vetDetails.closed}</Badge>
                )}
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="mt-4 flex items-start gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0" />
            <span>{vet.address}, {vet.neighborhood}, {vet.city}</span>
          </div>

          {/* Description */}
          <div className="mt-6">
            <h2 className="text-xl font-semibold text-foreground">{vetDetails.about}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{vet.description}</p>
          </div>

          <Separator className="my-8" />

          {/* Services */}
          <div>
            <h2 className="text-xl font-semibold text-foreground">{vetDetails.services}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {vet.services.map((service) => (
                <Card key={service.id} className="border-border">
                  <CardContent className="flex items-start gap-4 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <CheckCircle className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{service.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                      {service.price && (
                        <p className="mt-1 text-sm font-medium text-primary">{service.price}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Animal Types */}
          <div>
            <h2 className="text-xl font-semibold text-foreground">{vetDetails.animalsWeTreat}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {vet.animalTypes.map((type) => (
                <Badge key={type} variant="secondary" className="px-4 py-2 text-sm capitalize">
                  {type.replace('-', ' ')}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Team */}
          <div>
            <h2 className="text-xl font-semibold text-foreground">{vetDetails.ourTeam}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {vet.professionals.map((professional) => (
                <Card key={professional.id} className="border-border">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={professional.photo} alt={professional.name} />
                      <AvatarFallback>{professional.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <h3 className="mt-4 font-semibold text-foreground">{professional.name}</h3>
                    <p className="text-sm text-muted-foreground">{professional.role}</p>
                    <div className="mt-2 flex flex-wrap justify-center gap-1">
                      {professional.specialties.map((specialty) => (
                        <Badge key={specialty} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-semibold text-foreground">{vetDetails.recentReviews}</h2>
            <div className="mt-4 space-y-4">
              {vet.reviews.map((review) => (
                <Card key={review.id} className="border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar>
                        <AvatarFallback>{review.author.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-foreground">{review.author}</h4>
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-muted'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{review.comment}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            {/* Contact Card */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-lg">{vetDetails.contactInfo.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-muted-foreground" />
                  <a href={`tel:${vet.phone}`} className="text-sm hover:text-primary">
                    {vet.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-muted-foreground" />
                  <a href={`mailto:${vet.email}`} className="text-sm hover:text-primary">
                    {vet.email}
                  </a>
                </div>
                {vet.website && (
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground" />
                    <a 
                      href={vet.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm hover:text-primary"
                    >
                      {vetDetails.contactInfo.visitWebsite}
                    </a>
                  </div>
                )}
                
                {/* WhatsApp CTA */}
                <Button asChild className="mt-4 w-full gap-2" size="lg">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" />
                    {vetDetails.contactInfo.whatsappButton}
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Working Hours Card */}
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5" />
                  {vetDetails.workingHours.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {vet.workingHours.map((schedule) => (
                    <div 
                      key={schedule.day} 
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-muted-foreground">{schedule.day}</span>
                      <span className={schedule.isClosed ? 'text-muted-foreground' : 'text-foreground'}>
                        {schedule.isClosed ? vetDetails.workingHours.closed : `${schedule.open} - ${schedule.close}`}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
