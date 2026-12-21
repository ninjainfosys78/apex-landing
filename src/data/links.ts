// The kit asks these for blog cross-links. This site has no product pages.
import type { SiteLinks } from '@ninjainfosys/site-kit/contract';

export const productTags: SiteLinks['productTags'] = {};
export const productLink: SiteLinks['productLink'] = () => null;
export const productsForTags: SiteLinks['productsForTags'] = () => [];
export const solutionsForTags: SiteLinks['solutionsForTags'] = () => [];
