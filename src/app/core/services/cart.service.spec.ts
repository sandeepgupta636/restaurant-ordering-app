import { MenuItem } from '../models';
import { CartService } from './cart.service';
import { StorageService } from './storage.service';

const item: MenuItem = {
  id: 'pizza', categoryId: 'pizza', name: 'Pizza', description: '', price: 400, image: '',
  veg: true, spicy: false, rating: 4, prepMinutes: 10, popular: false,
  sizes: [{ id: 'large', name: 'Large', price: 200 }],
  addons: [{ id: 'cheese', name: 'Cheese', price: 50 }],
};

describe('CartService', () => {
  let cart: CartService;

  beforeEach(() => {
    localStorage.clear();
    cart = new CartService(new StorageService());
  });

  it('merges identical choices and keeps different ones apart', () => {
    cart.add(item);
    cart.add(item);
    cart.add(item, 1, item.sizes[0], item.addons);
    expect(cart.lines.length).toBe(2);
    expect(cart.lines[0].quantity).toBe(2);
    expect(cart.lines[1].unitPrice).toBe(650);
  });

  it('signals each addition, including additions merged into an existing line', () => {
    let additions = 0;
    cart.added$.subscribe(() => additions++);

    cart.add(item);
    cart.add(item);

    expect(additions).toBe(2);
  });

  it('removes a line when its quantity reaches zero', () => {
    cart.add(item);
    cart.setQuantity(cart.lines[0].key, 0);
    expect(cart.lines).toEqual([]);
  });

  it('caps the quantity', () => {
    cart.add(item, 99);
    expect(cart.lines[0].quantity).toBe(20);
  });

  it('charges delivery below the free threshold, never for pickup', () => {
    cart.add(item);
    expect(cart.totals('delivery')).toEqual({ subtotal: 400, deliveryFee: 100, tax: 52, total: 552 });
    expect(cart.totals('pickup').total).toBe(452);
    cart.add(item, 3);
    expect(cart.totals('delivery').deliveryFee).toBe(0);
  });

  it('restores the cart from LocalStorage', () => {
    cart.add(item, 2);
    expect(new CartService(new StorageService()).lines[0].quantity).toBe(2);
  });
});
