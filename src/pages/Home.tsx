import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ProductCard from '@/components/ProductCard';
import ContactForm from '@/components/ContactForm';
import { 
  Lightbulb, 
  Layout, 
  Palette, 
  Sofa,
  Star,
  Quote,
  Award,
  Users,
  Calendar
} from 'lucide-react';

// Import images
import heroBackground from '@/assets/hero-background.jpg';
import lightingProduct from '@/assets/lighting-product.jpg';
import furnitureProduct from '@/assets/furniture-product.jpg';
import wallArtProduct from '@/assets/wall-art-product.jpg';
import curtainsProduct from '@/assets/curtains-product.jpg';

const Home = () => {
  const services = [
    {
      icon: Lightbulb,
      title: "Lighting Design",
      description: "Create the perfect ambiance with carefully curated lighting solutions."
    },
    {
      icon: Layout,
      title: "Space Planning",
      description: "Optimize your space for both functionality and aesthetic appeal."
    },
    {
      icon: Palette,
      title: "Color Consultation",
      description: "Expert color schemes that reflect your personality and style."
    },
    {
      icon: Sofa,
      title: "Furniture Selection",
      description: "Handpicked furniture pieces that complement your vision."
    }
  ];

  const featuredProducts = [
    {
      image: lightingProduct,
      title: "Modern Pendant Lighting",
      description: "Elegant brass-accented pendant lights for sophisticated spaces.",
      category: "Lighting"
    },
    {
      image: furnitureProduct,
      title: "Luxury Velvet Sofa",
      description: "Premium velvet seating with exceptional comfort and style.",
      category: "Furniture"
    },
    {
      image: wallArtProduct,
      title: "Abstract Wall Art",
      description: "Contemporary artwork with gold accents for modern interiors.",
      category: "Wall Art"
    },
    {
      image: curtainsProduct,
      title: "Designer Window Treatments",
      description: "Custom curtains and drapes in luxury fabrics.",
      category: "Curtains"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      quote: "Elegant Spaces transformed our home into a masterpiece. Their attention to detail is unmatched.",
      rating: 5
    },
    {
      name: "Michael Chen",
      quote: "Professional, creative, and absolutely stunning results. Highly recommend their services.",
      rating: 5
    },
    {
      name: "Emma Williams",
      quote: "They understood our vision perfectly and brought it to life beyond our expectations.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-screen bg-cover bg-center bg-no-repeat flex items-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white">
            <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Designing Spaces with 
              <span className="text-accent block">Elegance</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Transform your environment into a reflection of your unique style and sophistication.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products">
                <Button variant="elegant" size="lg" className="w-full sm:w-auto">
                  Explore Our Work
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                Get Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-8">
              About Elegant Spaces
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              With over a decade of experience in luxury interior design, we specialize in creating 
              sophisticated spaces that perfectly balance aesthetics and functionality. Our team of 
              talented designers works closely with each client to bring their vision to life, 
              ensuring every detail reflects their unique style and personality.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">Award Winning</h3>
                <p className="text-muted-foreground">Recognized for excellence in interior design</p>
              </div>
              <div className="text-center">
                <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">500+ Clients</h3>
                <p className="text-muted-foreground">Trusted by homeowners and businesses</p>
              </div>
              <div className="text-center">
                <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-playfair text-xl font-semibold mb-2">10+ Years</h3>
                <p className="text-muted-foreground">Decade of design expertise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From concept to completion, we offer comprehensive interior design services 
              tailored to your needs and style preferences.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300 border-border">
                <CardContent className="p-8">
                  <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="font-playfair text-xl font-semibold text-card-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured Products */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h3 className="font-playfair text-3xl font-bold text-foreground mb-4">
                Featured Products
              </h3>
              <p className="text-muted-foreground">
                Discover our curated collection of premium interior pieces
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product, index) => (
                <ProductCard
                  key={index}
                  image={product.image}
                  title={product.title}
                  description={product.description}
                  category={product.category}
                />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Link to="/products">
                <Button variant="elegant" size="lg">
                  View All Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients who have 
              transformed their spaces with Elegant Spaces.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-8">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-accent mb-4" />
                  <p className="text-card-foreground mb-6 italic leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-card-foreground">
                      {testimonial.name}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-8">
                Let's Create Something Beautiful Together
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Ready to transform your space? Get in touch with our team of expert designers 
                to discuss your project and bring your vision to life.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-accent w-12 h-12 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent-foreground" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">hello@elegantspaces.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-accent w-12 h-12 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent-foreground" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground">(555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-accent w-12 h-12 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-accent-foreground" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Address</p>
                    <p className="text-muted-foreground">123 Design Street, New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-background rounded-lg p-8 shadow-sm border border-border">
              <h3 className="font-playfair text-2xl font-bold text-foreground mb-6">
                Send us a message
              </h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;