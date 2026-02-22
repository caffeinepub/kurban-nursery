import { Category } from '../backend';
import { Button } from '@/components/ui/button';
import { Flower2, Apple, Home, Package } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategory: Category | 'all';
  onCategoryChange: (category: Category | 'all') => void;
}

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const categories: Array<{ value: Category | 'all'; label: string; icon: React.ReactNode; image?: string }> = [
    { value: 'all', label: 'All Products', icon: <Package className="h-5 w-5" /> },
    {
      value: Category.FloweringPlants,
      label: 'Flowering Plants',
      icon: <Flower2 className="h-5 w-5" />,
      image: '/assets/generated/category-flowering.dim_128x128.png',
    },
    {
      value: Category.FruitPlants,
      label: 'Fruit Plants',
      icon: <Apple className="h-5 w-5" />,
      image: '/assets/generated/category-fruit.dim_128x128.png',
    },
    {
      value: Category.IndoorShowPlants,
      label: 'Indoor Plants',
      icon: <Home className="h-5 w-5" />,
      image: '/assets/generated/category-indoor.dim_128x128.png',
    },
    {
      value: Category.PotsFertilizers,
      label: 'Pots & Fertilizers',
      icon: <Package className="h-5 w-5" />,
      image: '/assets/generated/category-pots.dim_128x128.png',
    },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <Button
          key={category.value}
          variant={selectedCategory === category.value ? 'default' : 'outline'}
          onClick={() => onCategoryChange(category.value)}
          className="gap-2"
        >
          {category.image ? (
            <img src={category.image} alt={category.label} className="h-5 w-5" />
          ) : (
            category.icon
          )}
          <span className="hidden sm:inline">{category.label}</span>
        </Button>
      ))}
    </div>
  );
}
