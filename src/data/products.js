import content from '../content/products.json';
import { mediaUrl } from '../lib/media';

// The order here is the order on the site. Edit the list in the CMS at /admin.
export const PRODUCTS = content.products.map((p) => ({ ...p, image: mediaUrl(p.image) }));

export const FURNITURE = PRODUCTS.filter((p) => p.category === 'furniture');
export const ELECTRONICS = PRODUCTS.filter((p) => p.category === 'electronics');
export const FEATURED = PRODUCTS.filter((p) => p.featured);
