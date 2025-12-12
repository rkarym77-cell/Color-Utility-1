

import React from 'react';
import { 
  Wand2, Layers, Bot, Monitor, Component, Grid3X3, 
  Layout, Contrast, Image as ImageIcon, Brush, PaintBucket, 
  FileImage, Star, RefreshCcw, Grid, Palette, Type, 
  List, FolderHeart, History, Home, PenTool, Sparkles,
  CreditCard
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { AppView } from '../types';

export interface ToolConfig {
  id: AppView;
  label: string;
  icon: LucideIcon;
  description: string;
  category: 'Creation Suite' | 'Analysis & Editing' | 'Reference & Library' | 'Personal & App' | 'Quick Access' | 'Saved' | 'Trending';
  isNew?: boolean;
}

export const TOOL_CATEGORIES = [
  {
    title: "Creation Suite",
    description: "Generate and design with AI-powered tools.",
    icon: SparklesIcon, 
    color: "text-purple-400"
  },
  {
    title: "Analysis & Editing",
    description: "Refine, validate, and extract colors.",
    icon: SlidersIcon,
    color: "text-blue-400"
  },
  {
    title: "Reference & Library",
    description: "Standard libraries and assets.",
    icon: BookIcon,
    color: "text-emerald-400"
  },
  {
    title: "Personal & App",
    description: "Manage your account and preferences.",
    icon: UserIcon,
    color: "text-orange-400"
  }
];

// Helper icons for categories
function SparklesIcon(props: any) { return <Bot {...props} />; } 
function SlidersIcon(props: any) { return <Layout {...props} />; }
function BookIcon(props: any) { return <Palette {...props} />; }
function UserIcon(props: any) { return <FolderHeart {...props} />; }

export const TOOLS: ToolConfig[] = [
  // Creation
  { id: AppView.GENERATOR, label: 'Palette Generator', icon: Wand2, description: 'AI-powered color palette generation engine.', category: 'Creation Suite' },
  { id: AppView.PALETTE_BUILDER, label: 'Palette Builder', icon: PenTool, description: 'Manually construct and refine custom palettes.', category: 'Creation Suite', isNew: true },
  { id: AppView.GRADIENT, label: 'Gradient Creator', icon: Layers, description: 'Professional gradient editor with mesh support.', category: 'Creation Suite' },
  { id: AppView.HARMONY, label: 'Harmony Engine', icon: Palette, description: 'Generate complementary & analogous color harmonies.', category: 'Creation Suite' },
  { id: AppView.COLOR_BOT, label: 'Color Bot AI', icon: Bot, description: 'Intelligent design assistant for color tasks.', category: 'Creation Suite' },
  { id: AppView.BACKGROUND, label: 'Background Maker', icon: Monitor, description: 'Customizable CSS pattern generator.', category: 'Creation Suite' },
  { id: AppView.BLEND, label: 'Blend Maker', icon: Component, description: 'Smooth chromatic interpolation tool.', category: 'Creation Suite' },
  { id: AppView.COLLAGE, label: 'Collage Maker', icon: Grid3X3, description: 'Aesthetic moodboard composition.', category: 'Creation Suite' },

  // Analysis
  { id: AppView.VISUALIZER, label: 'UI Visualizer', icon: Layout, description: 'Real-time UI component simulation.', category: 'Analysis & Editing' },
  { id: AppView.CONTRAST_CHECKER, label: 'Contrast Checker', icon: Contrast, description: 'WCAG accessibility validation.', category: 'Analysis & Editing' },
  { id: AppView.IMAGE_EXTRACTOR, label: 'Image Picker', icon: ImageIcon, description: 'Advanced dominant color extraction.', category: 'Analysis & Editing' },
  { id: AppView.COLORIZER, label: 'Image Colorizer', icon: Brush, description: 'Professional duotone filter application.', category: 'Analysis & Editing' },
  { id: AppView.SVG_RECOLOR, label: 'SVG Recolor', icon: PaintBucket, description: 'Vector graphics recoloring tool.', category: 'Analysis & Editing' },
  { id: AppView.IMAGE_CONVERTER, label: 'Image Converter', icon: FileImage, description: 'Local format conversion utility.', category: 'Analysis & Editing' },

  // Reference
  { id: AppView.GALLERY, label: 'Explore Palettes', icon: Star, description: 'Millions of curated community palettes.', category: 'Reference & Library' },
  { id: AppView.CONVERTER, label: 'Color Converter', icon: RefreshCcw, description: 'Comprehensive format calculator.', category: 'Reference & Library' },
  { id: AppView.TAILWIND, label: 'Tailwind Colors', icon: Grid, description: 'Official Tailwind CSS spectrum.', category: 'Reference & Library' },
  { id: AppView.STARTER_KITS, label: 'Starter Kits', icon: Palette, description: 'Industry-standard color systems.', category: 'Reference & Library' },
  { id: AppView.LIST_GRADIENTS, label: 'List of Gradients', icon: Layers, description: 'Curated collection of web gradients.', category: 'Reference & Library' },
  { id: AppView.LIST_COLORS, label: 'List of Colors', icon: List, description: 'Standard HTML color names.', category: 'Reference & Library' },
  { id: AppView.FONTS, label: 'Font Tools', icon: Type, description: 'Typography pairing and preview.', category: 'Reference & Library' },

  // Personal & App
  { id: AppView.COLLECTIONS, label: 'My Collections', icon: FolderHeart, description: 'Your saved palettes and assets.', category: 'Personal & App' },
];

export const SIDEBAR_GROUPS = [
  {
    title: "Quick Access",
    items: [
      { id: AppView.HOME, label: 'Home', icon: Home },
      { id: AppView.GENERATOR, label: 'Palette Generator', icon: Wand2 },
      { id: AppView.PALETTE_BUILDER, label: 'Palette Builder', icon: PenTool },
      { id: AppView.GRADIENT, label: 'Gradient Creator', icon: Layers },
      { id: AppView.HARMONY, label: 'Harmony Engine', icon: Sparkles },
    ]
  },
  {
    title: "Saved",
    items: [
      { id: AppView.COLLECTIONS, label: 'My Collections', icon: FolderHeart },
    ]
  },
  {
    title: "Trending",
    items: [
      { id: AppView.GALLERY, label: 'Trending Palettes', icon: Star },
      { id: AppView.LIST_COLORS, label: 'List of Colors', icon: List },
      { id: AppView.LIST_GRADIENTS, label: 'List of Gradients', icon: Layers },
    ]
  }
];