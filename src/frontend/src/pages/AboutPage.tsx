import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="container py-8 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <img
            src="/assets/generated/nursery-logo.dim_256x256.png"
            alt="Kurban Nursery"
            className="h-24 w-24 mx-auto mb-6"
          />
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Kurban Nursery</h1>
          <p className="text-xl text-muted-foreground">Your Trusted Partner in Green Living</p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-display font-bold mb-4">About Us</h2>
            <p className="text-muted-foreground mb-4">
              Welcome to Kurban Nursery, where we bring nature closer to you. Founded and managed by Kurban, we are
              dedicated to providing high-quality plants, gardening supplies, and expert care advice to help you create
              your dream garden.
            </p>
            <p className="text-muted-foreground">
              With years of experience in horticulture and a passion for green living, we offer a wide selection of
              flowering plants, fruit plants, indoor plants, and all the supplies you need to nurture them. Our mission
              is to make gardening accessible and enjoyable for everyone.
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Location
              </h3>
              <p className="text-muted-foreground mb-4">
                Chilkana Road, Barthakayasth Pather
                <br />
                Sultanpur
              </p>
              <Button
                variant="outline"
                className="w-full"
                onClick={() =>
                  window.open('https://www.google.com/maps/search/?api=1&query=Chilkana+Sultanpur', '_blank')
                }
              >
                View on Google Maps
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Contact Us
              </h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <a href="tel:9761265432" className="hover:text-primary transition-colors">
                    9761265432
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <a href="tel:9719976936" className="hover:text-primary transition-colors">
                    9719976936
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <a href="tel:9719976874" className="hover:text-primary transition-colors">
                    9719976874
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <span>kurban.nursery</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-primary/5">
          <CardContent className="p-8">
            <h3 className="font-display font-semibold text-lg mb-4">Why Choose Kurban Nursery?</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Wide variety of healthy, well-maintained plants</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Expert care tips and guidance for every plant</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Quality pots, fertilizers, and gardening supplies</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Free delivery within 5km radius</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold">•</span>
                <span>Competitive prices and excellent customer service</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
