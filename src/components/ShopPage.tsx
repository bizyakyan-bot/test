import { ShopSection } from './ShopSection';
import type { ShopProduct } from '../data';

export const ShopPage = ({ onOpenProductDetail }: { onOpenProductDetail: (product: ShopProduct) => void }) => (
  <div className="pt-[72px]">
    <ShopSection asPage onOpenProductDetail={onOpenProductDetail} />
  </div>
);
