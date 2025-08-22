import { useState } from 'react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { Filter } from 'lucide-react';

// Import images
import lightingProduct from '@/assets/lighting-product.jpg';
import furnitureProduct from '@/assets/furniture-product.jpg';
import wallArtProduct from '@/assets/wall-art-product.jpg';
import curtainsProduct from '@/assets/curtains-product.jpg';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Lighting', 'Furniture', 'Wall Art', 'Curtains', 'Accessories'];

  const products = [
    {
      image: lightingProduct,
      title: "Modern Pendant Lighting",
      description: "Elegant brass-accented pendant lights perfect for dining rooms and kitchens.",
      category: "Lighting"
    },
    {
      image: furnitureProduct,
      title: "Luxury Velvet Sofa",
      description: "Premium velvet seating with exceptional comfort and timeless style.",
      category: "Furniture"
    },
    {
      image: wallArtProduct,
      title: "Abstract Wall Art",
      description: "Contemporary artwork with gold accents that elevates any modern interior.",
      category: "Wall Art"
    },
    {
      image: curtainsProduct,
      title: "Designer Window Treatments",
      description: "Custom curtains and drapes crafted from the finest luxury fabrics.",
      category: "Curtains"
    },
    {
      image: lightingProduct,
      title: "Crystal Chandelier",
      description: "Stunning crystal chandelier that creates dramatic lighting effects.",
      category: "Lighting"
    },
    {
      image: furnitureProduct,
      title: "Marble Coffee Table",
      description: "Elegant marble-top coffee table with brass accents and clean lines.",
      category: "Furniture"
    },
    {
      image: wallArtProduct,
      title: "Botanical Print Series",
      description: "Beautiful botanical prints that bring nature's elegance indoors.",
      category: "Wall Art"
    },
    {
      image: curtainsProduct,
      title: "Silk Panel Curtains",
      description: "Luxurious silk curtains that add sophistication to any room.",
      category: "Curtains"
    },
    {
      image: lightingProduct,
      title: "Table Lamp Collection",
      description: "Artisan-crafted table lamps with unique ceramic bases and fabric shades.",
      category: "Lighting"
    },
    {
      image: furnitureProduct,
      title: "Accent Armchair",
      description: "Statement armchair in rich velvet with distinctive curved silhouette.",
      category: "Furniture"
    },
    {
      image: wallArtProduct,
      title: "Gallery Wall Set",
      description: "Curated collection of prints perfect for creating an inspiring gallery wall.",
      category: "Wall Art"
    },
    {
      image: curtainsProduct,
      title: "Blackout Roman Shades",
      description: "Functional and stylish roman shades that provide privacy and light control.",
      category: "Curtains"
    }
  ];

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-playfair text-4xl md:text-6xl font-bold text-foreground mb-6">
              Our Product Collection
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover our carefully curated selection of premium interior design pieces. 
              Each item is chosen for its exceptional quality, timeless design, and ability 
              to transform your space into something extraordinary.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <span className="text-muted-foreground font-medium">Filter by category:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "elegant" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="transition-all duration-200"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={`${product.category}-${index}`}
                image={product.image}
                title={product.title}
                description={product.description}
                category={product.category}
              />
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="bg-muted rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Filter className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="font-playfair text-2xl font-semibold text-foreground mb-4">
                No products found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your filters or browse all categories.
              </p>
              <Button 
                variant="elegant" 
                onClick={() => setSelectedCategory('All')}
              >
                Show All Products
              </Button>
            </div>
          )}

          {/* Call to Action */}
          <div className="text-center mt-20 bg-muted rounded-lg p-12">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Need Custom Solutions?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Can't find exactly what you're looking for? Our design team can create 
              custom pieces tailored to your specific needs and style preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="elegant" size="lg">
                Request Custom Design
              </Button>
              <Button variant="outline" size="lg">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;