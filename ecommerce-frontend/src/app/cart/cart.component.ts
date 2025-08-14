export class CartComponent {
  items: any[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.items = this.cartService.getItems();
    this.calculateTotal();
  }

  calculateTotal() {
    this.total = this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  addItem(item: any) {
    this.cartService.addItem(item);
    this.loadCart();
  }

  removeItem(item: any) {
    this.cartService.removeItem(item);
    this.loadCart();
  }

  updateItemQuantity(item: any, quantity: number) {
    this.cartService.updateItemQuantity(item, quantity);
    this.loadCart();
  }

  proceedToCheckout() {
    // Logic to navigate to checkout
  }
}