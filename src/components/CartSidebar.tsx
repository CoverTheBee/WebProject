import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-black/30 backdrop-blur-xl border-l border-white/20 z-50 transform transition-all duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] rounded-lg">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Panier</h2>
                <p className="text-sm text-blue-200 opacity-80">
                  {itemCount} article{itemCount !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white/20 transition-all interactive"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-blue-200 opacity-60" />
              </div>
              <p className="text-blue-200 opacity-80">Votre panier est vide</p>
              <p className="text-sm text-blue-200 opacity-60 mt-2">
                Ajoutez des produits pour commencer
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white/5 backdrop-blur-xl border border-white/20 rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center space-x-4">
                  {/* Product Image */}
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0061D8]/20 to-[#4F9EFF]/20 rounded-lg flex items-center justify-center border border-white/10">
                    <span className="text-sm font-bold text-[#4F9EFF]">
                      {item.category.substring(0, 3).toUpperCase()}
                    </span>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-white font-medium text-sm mb-1">{item.name}</h3>
                    <p className="text-blue-200 opacity-80 text-xs mb-2">{item.category}</p>
                    <p className="text-lg font-bold text-white">{item.price}€</p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                      className="p-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg hover:bg-white/20 transition-all interactive"
                    >
                      <Minus className="w-3 h-3 text-white" />
                    </button>
                    <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg hover:bg-white/20 transition-all interactive"
                    >
                      <Plus className="w-3 h-3 text-white" />
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 bg-red-500/20 backdrop-blur-xl border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-all interactive"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/20 space-y-4">
            {/* Total */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-white">Total</span>
              <span className="text-2xl font-bold text-white">{total.toFixed(2)}€</span>
            </div>

            {/* Checkout Button */}
            <button className="w-full px-6 py-4 bg-gradient-to-r from-[#0061D8] to-[#4F9EFF] text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 interactive">
              Procéder au Paiement
            </button>

            {/* Continue Shopping */}
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-medium rounded-full hover:bg-white/20 transition-all interactive"
            >
              Continuer mes Achats
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;