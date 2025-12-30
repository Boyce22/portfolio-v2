'use client';

import { motion } from 'framer-motion';

import { TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';

export interface CategoryItem {
  id: string;
  label: string;
  icon: string;
}

interface CategoryTabsProps {
  categories: CategoryItem[];
  activeCategory: string;
  onCategoryChange: (value: string) => void;
}

export function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="mb-8 flex justify-center"
    >
      <Select value={activeCategory} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-full sm:hidden">
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category.id} value={category.id}>
              {category.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <TabsList className="hidden sm:flex bg-transparent border border-zinc-800 p-1.5 gap-1">
        {categories.map((category) => (
          <TabsTrigger
            key={category.id}
            value={category.id}
            className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white"
          >
            <i className={category.icon} />
            <span>{category.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
    </motion.div>
  );
}
