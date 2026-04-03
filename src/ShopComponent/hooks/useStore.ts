import { useEffect, useState } from 'react';
import { Product, CartItem } from '../types/product';

export const useStore = () => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<Product[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        const savedWishlist = localStorage.getItem('wishlist');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
        if (savedWishlist) {
            setWishlist(JSON.parse(savedWishlist));
        }
        setIsLoaded(true);
    }, []);

    const saveCart = (items: CartItem[]) => {
        localStorage.setItem('cart', JSON.stringify(items));
        setCart(items);
    };

    const saveWishlist = (items: Product[]) => {
        localStorage.setItem('wishlist', JSON.stringify(items));
        setWishlist(items);
    };

    const addToCart = (product: Product) => {
        setCart(prevCart => {
            const exists = prevCart.find((p) => p.id === product.id);
            let updated: CartItem[];
            if (exists) {
                updated = prevCart.map(p =>
                    p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
                );
            } else {
                updated = [...prevCart, { ...product, quantity: 1 }];
            }
            localStorage.setItem('cart', JSON.stringify(updated));
            return updated;
        });
    };
    const removeFromCart = (id: number) => saveCart(cart.filter((p) => p.id !== id));

    const updateQuantity = (id: number, quantity: number) => saveCart(cart.map((p) => (p.id === id ? { ...p, quantity } : p)));
    const toggleWishlist = (product: Product) => {
        const exists = wishlist.find((p) => p.id === product.id);
        if (exists) {
            saveWishlist(wishlist.filter((p) => p.id !== product.id));
        } else {
            saveWishlist([...wishlist, product]);
        }
    }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountRate = 0.1; // 10% discount
    let shipping = 2000;
    if (subtotal > 5000) {
        shipping = 0;
    }
    const discount = subtotal * discountRate;
    const total = subtotal + shipping - discount;

    const clearCart = () => saveCart([]);
    const clearWishlist = () => saveWishlist([]);

    return {cart, wishlist, addToCart, removeFromCart, toggleWishlist, updateQuantity, shipping, clearCart, clearWishlist, subtotal, discount, total, isLoaded};
}