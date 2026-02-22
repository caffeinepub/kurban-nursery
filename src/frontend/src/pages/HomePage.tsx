import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';
import { Flower2, Apple, Home, Package, ArrowRight, Leaf, Droplets, Sun } from 'lucide-react';
import { Category } from '../backend';

export default function HomePage() {
  const navigate = useNavigate();

  const categories = [
    {
      title: 'Flowering Plants',
      description: 'Beautiful blooms for your garden',
      icon: <Flower2 className="h-8 w-8" />,
      image: '/assets/generated/category-flowering.dim_128x128.png',
      category: Category.FloweringPlants,
    },
    {
      title: 'Fruit Plants',
      description: 'Fresh fruits from your backyard',
      icon: <Apple className="h-8 w-8" />,
      image: '/assets/generated/category-fruit.dim_128x128.png',
      category: Category.FruitPlants,
    },
    {
      title: 'Indoor Plants',
      description: 'Perfect for home decoration',
      icon: <Home className="h-8 w-8" />,
      image: '/assets/generated/category-indoor.dim_128x128.png',
      category: Category.IndoorShowPlants,
    },
    {
      title: 'Pots & Fertilizers',
      description: 'Everything for plant care',
      icon: <Package className="h-8 w-8" />,
      image: '/assets/generated/category-pots.dim_128x128.png',
      category: Category.PotsFertilizers,
    },
  ];

  const features = [
    {
      icon: <Leaf className="h-6 w-6 text-primary" />,
      title: 'Quality Plants',
      description: 'Healthy, well-maintained plants',
    },
    {
      icon: <Droplets className="h-6 w-6 text-primary" />,
      title: 'Care Tips',
      description: 'Expert guidance for every plant',
    },
    {
      icon: <Sun className="h-6 w-6 text-primary" />,
      title: 'Free Delivery',
      description: 'Within 5km radius',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 to-background">
        <div className="container py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-balance">
                Welcome to <span className="text-primary">Kurban Nursery</span>
              </h1>
              <p className="text-lg text-muted-foreground text-balance">
                Your trusted source for quality plants, gardening supplies, and expert care advice. Transform your space into a green paradise.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => navigate({ to: '/products' })}>
                  Browse Plants
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate({ to: '/about' })}>
                  About Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1200x400.png"
                alt="Kurban Nursery"
                className="rounded-2xl shadow-botanical w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Explore Our Collection</h2>
          <p className="text-muted-foreground text-lg">Find the perfect plants for your space</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card
              key={category.title}
              className="group cursor-pointer hover:shadow-botanical transition-all duration-300"
              onClick={() => navigate({ to: '/products', search: { category: category.category } })}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <img src={category.image} alt={category.title} className="h-12 w-12" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg">Quality and care in every plant</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="p-6 text-center space-y-3">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <h3 className="font-display font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-8 md:p-12 text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold">Ready to Start Your Garden?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse our extensive collection of plants and gardening supplies. Free delivery within 5km!
            </p>
            <Button size="lg" onClick={() => navigate({ to: '/products' })}>
              Shop Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
