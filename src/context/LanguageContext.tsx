import { useState, useEffect, createContext, useContext } from "react";

type Language = "ru" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ru: {
    // Navbar
    "nav.women": "Женщинам",
    "nav.men": "Мужчинам",
    "nav.kids": "Детям",
    "nav.accessories": "Аксессуары",
    "nav.sale": "Распродажа",
    "nav.free_shipping": "БЕСПЛАТНАЯ ДОСТАВКА ОТ $100 · КОД:",
    "nav.my_account": "Личный кабинет",
    "nav.login": "Войти",
    "nav.theme": "Тема",
    
    // Hero
    "hero.new_collection": "НОВАЯ КОЛЛЕКЦИЯ",
    "hero.title": "Откройте для себя стиль",
    "hero.subtitle": "Изысканная коллекция одежды для тех, кто ценит качество и элегантность",
    "hero.shop_now": "СМОТРЕТЬ КОЛЛЕКЦИЮ",
    "hero.featured": "ВЫБРАННОЕ",
    "hero.featured_name": "Scarlet Evening Gown",
    "hero.featured_price": "$285",
    
    // Categories
    "categories.new_arrivals": "НОВИНКИ",
    "categories.title": "Новые поступления",
    "categories.count": "({count})",
    "categories.showing": "Показано {shown} из {total} товаров",
    "categories.reset": "Сбросить все фильтры",
    "categories.add_to_cart": "ДОБАВИТЬ",
    "categories.women": "Женщинам",
    "categories.men": "Мужчинам",
    
    // Auth
    "auth.login": "Войти",
    "auth.register": "Регистрация",
    "auth.email": "Email",
    "auth.password": "Пароль",
    "auth.name": "Имя",
    "auth.confirm_password": "Подтвердите пароль",
    "auth.phone": "Телефон (необязательно)",
    "auth.have_account": "Уже есть аккаунт?",
    "auth.no_account": "Нет аккаунта?",
    
    // Dashboard
    "dashboard.my_profile": "My Profile",
    "dashboard.order_history": "История заказов",
    "dashboard.wishlist": "Избранное",
    "dashboard.bonuses": "Бонусы и промокоды",
    "dashboard.reviews": "Мои отзывы",
    "dashboard.sign_out": "Выйти",
    "dashboard.personal_info": "Personal Information",
    "dashboard.edit": "ИЗМЕНИТЬ",
    "dashboard.save_changes": "СОХРАНИТЬ ИЗМЕНЕНИЯ",
    "dashboard.cancel": "ОТМЕНА",
    "dashboard.full_name": "ПОЛНОЕ ИМЯ",
    "dashboard.email": "EMAIL",
    "dashboard.phone": "ТЕЛЕФОН (ОПЦИОНАЛЬНО)",
    "dashboard.bonus_points": "БОНУСНЫЕ БАЛЛЫ",
    "dashboard.member_since": "Участник с {date}",
    "dashboard.saving": "СОХРАНЕНИЕ...",
    "dashboard.profile_updated": "Профиль обновлён!",
    "dashboard.no_orders": "Вы ещё не сделали заказов.",
    "dashboard.empty_wishlist": "Ваш список избранного пуст.",
    "dashboard.browse_products": "СМОТРЕТЬ ТОВАРЫ",
    "dashboard.bonus_balance": "ВАШ БОНУСНЫЙ БАЛАНС",
    "dashboard.points": "баллов",
    "dashboard.earn_points": "Зарабатывайте баллы с каждой покупкой и меняйте их на эксклюзивные скидки.",
    "dashboard.active_promos": "АКТИВНЫЕ ПРОМОКОДЫ",
    "dashboard.no_promos": "Нет активных промокодов.",
    "dashboard.used_codes": "ИСПОЛЬЗОВАННЫЕ КОДЫ",
    "dashboard.copy": "КОПИРОВАТЬ",
    "dashboard.copied": "СКОПИРОВАНО",
    "dashboard.expires": "Действует до {date}",
    "dashboard.my_reviews": "Мои отзывы",
    "dashboard.write_review": "ОСТАВИТЬ ОТЗЫВ",
    "dashboard.cancel_review": "ОТМЕНИТЬ",
    "dashboard.submit_review": "ОТПРАВИТЬ ОТЗЫВ",
    "dashboard.no_reviews": "У вас пока нет отзывов.",
    "dashboard.share_thoughts": "Поделитесь своими впечатлениями о товаре...",
    
    // Cart
    "cart.your_bag": "Ваша сумка ({count})",
    "cart.empty_bag": "Ваша сумка пуста",
    "cart.empty_desc": "Добавьте beberapa beautiful pieces to get started.",
    "cart.subtotal": "Подытог ({count} товаров)",
    "cart.free_shipping": "Бесплатная доставка при заказе от $100",
    "cart.checkout": "ОФОРМИТЬ ЗАКАЗ",
    "cart.order_placed": "Заказ оформлен!",
    "cart.order_info": "Заказ будет отправлен в течение 2-3 рабочих дней.",
    
    // Order status
    "order.pending": "В ожидании",
    "order.processing": "В обработке",
    "order.shipped": "Отправлен",
    "order.delivered": "Доставлен",
    "order.cancelled": "Отменён",
    
    // Accessibility
    "a11y.accessibility": "Доступность",
    "a11y.theme": "ТЕМА",
    "a11y.light": "Светлая",
    "a11y.dark": "Тёмная",
    "a11y.text_size": "РАЗМЕР ТЕКСТА",
    "a11y.normal": "Обычный",
    "a11y.large": "Крупный",
    "a11y.xlarge": "Очень крупный",
    "a11y.high_contrast": "Высокий контраст",
    "a11y.dyslexic_font": "Шрифт для дислексии",
    "a11y.visually_impaired": "Режим для слабовидящих: увеличьте размер текста и включите высокий контраст для лучшей читаемости.",
    
    // Footer
    "footer.newsletter": "Рассылка",
    "footer.newsletter_desc": "Подпишитесь на рассылку и получите скидку 15% на первый заказ",
    "footer.your_email": "Ваш email",
    "footer.subscribe": "ПОДПИСАТЬСЯ",
    "footer.subscribed": "Вы в списке! Проверьте почту для приветственного подарка.",
    "footer.about": "О нас",
    "footer.customer_service": "Обслуживание клиентов",
    "footer.shipping": "Доставка и возврат",
    "footer.size_guide": "Размерная сетка",
    "footer.contact": "Контакты",
    "footer.careers": "Карьера",
    "footer.press": "Пресса",
    "footer.affiliates": "Партнёрская программа",
    "footer.legal": "Правовая информация",
    "footer.privacy": "Политика конфиденциальности",
    "footer.terms": "Условия использования",
    "footer.cookies": "Файлы cookie",
    "footer.rights": "© 2026 VOILÀ. Все права защищены.",
    
    // Common
    "common.search": "Поиск...",
    "common.no_results": "Ничего не найдено для",
    "common.more_results": "+{count} ещё результатов",
  },
  en: {
    // Navbar
    "nav.women": "Women",
    "nav.men": "Men",
    "nav.kids": "Kids",
    "nav.accessories": "Accessories",
    "nav.sale": "Sale",
    "nav.free_shipping": "FREE SHIPPING ON ORDERS OVER $100 · USE CODE:",
    "nav.my_account": "Account",
    "nav.login": "Login",
    "nav.theme": "Theme",
    
    // Hero
    "hero.new_collection": "NEW COLLECTION",
    "hero.title": "Discover Your Style",
    "hero.subtitle": "An exquisite clothing collection for those who appreciate quality and elegance",
    "hero.shop_now": "SHOP NOW",
    "hero.featured": "FEATURED PIECE",
    "hero.featured_name": "Scarlet Evening Gown",
    "hero.featured_price": "$285",
    
    // Categories
    "categories.new_arrivals": "NEW ARRIVALS",
    "categories.title": "New Arrivals",
    "categories.count": "({count})",
    "categories.showing": "Showing {shown} of {total} products",
    "categories.reset": "Reset all filters",
    "categories.add_to_cart": "ADD TO CART",
    "categories.women": "Women",
    "categories.men": "Men",
    
    // Auth
    "auth.login": "Login",
    "auth.register": "Register",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.name": "Name",
    "auth.confirm_password": "Confirm password",
    "auth.phone": "Phone (optional)",
    "auth.have_account": "Already have an account?",
    "auth.no_account": "Don't have an account?",
    
    // Dashboard
    "dashboard.my_profile": "My Profile",
    "dashboard.order_history": "Order History",
    "dashboard.wishlist": "Wishlist",
    "dashboard.bonuses": "Bonuses & Promos",
    "dashboard.reviews": "My Reviews",
    "dashboard.sign_out": "Sign Out",
    "dashboard.personal_info": "Personal Information",
    "dashboard.edit": "EDIT",
    "dashboard.save_changes": "SAVE CHANGES",
    "dashboard.cancel": "CANCEL",
    "dashboard.full_name": "FULL NAME",
    "dashboard.email": "EMAIL",
    "dashboard.phone": "PHONE (OPTIONAL)",
    "dashboard.bonus_points": "BONUS POINTS",
    "dashboard.member_since": "Member since {date}",
    "dashboard.saving": "SAVING...",
    "dashboard.profile_updated": "Profile updated successfully!",
    "dashboard.no_orders": "You haven't placed any orders yet.",
    "dashboard.empty_wishlist": "Your wishlist is empty.",
    "dashboard.browse_products": "BROWSE PRODUCTS",
    "dashboard.bonus_balance": "YOUR BONUS BALANCE",
    "dashboard.points": "points",
    "dashboard.earn_points": "Earn points with every purchase and redeem them for exclusive discounts.",
    "dashboard.active_promos": "ACTIVE PROMO CODES",
    "dashboard.no_promos": "No active promo codes available.",
    "dashboard.used_codes": "USED CODES",
    "dashboard.copy": "COPY",
    "dashboard.copied": "COPIED",
    "dashboard.expires": "Expires {date}",
    "dashboard.my_reviews": "My Reviews",
    "dashboard.write_review": "WRITE REVIEW",
    "dashboard.cancel_review": "CANCEL",
    "dashboard.submit_review": "SUBMIT REVIEW",
    "dashboard.no_reviews": "You haven't written any reviews yet.",
    "dashboard.share_thoughts": "Share your thoughts about this product...",
    
    // Cart
    "cart.your_bag": "Your Bag ({count})",
    "cart.empty_bag": "Your bag is empty",
    "cart.empty_desc": "Add some beautiful pieces to get started.",
    "cart.subtotal": "Subtotal ({count} items)",
    "cart.free_shipping": "Free shipping on orders over $100",
    "cart.checkout": "CHECKOUT",
    "cart.order_placed": "Order placed!",
    "cart.order_info": "Your order will be shipped within 2-3 business days.",
    
    // Order status
    "order.pending": "Pending",
    "order.processing": "Processing",
    "order.shipped": "Shipped",
    "order.delivered": "Delivered",
    "order.cancelled": "Cancelled",
    
    // Accessibility
    "a11y.accessibility": "Accessibility",
    "a11y.theme": "THEME",
    "a11y.light": "Light",
    "a11y.dark": "Dark",
    "a11y.text_size": "TEXT SIZE",
    "a11y.normal": "Normal",
    "a11y.large": "Large",
    "a11y.xlarge": "Extra Large",
    "a11y.high_contrast": "High Contrast",
    "a11y.dyslexic_font": "Dyslexic Font",
    "a11y.visually_impaired": "Visually impaired mode: increase text size and enable high contrast for better readability.",
    
    // Footer
    "footer.newsletter": "Newsletter",
    "footer.newsletter_desc": "Subscribe to our newsletter and get 15% off your first order",
    "footer.your_email": "Your email",
    "footer.subscribe": "SUBSCRIBE",
    "footer.subscribed": "You're on the list! Check your email for your welcome gift.",
    "footer.about": "About Us",
    "footer.customer_service": "Customer Service",
    "footer.shipping": "Shipping & Returns",
    "footer.size_guide": "Size Guide",
    "footer.contact": "Contact Us",
    "footer.careers": "Careers",
    "footer.press": "Press",
    "footer.affiliates": "Affiliates",
    "footer.legal": "Legal Information",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "footer.cookies": "Cookies",
    "footer.rights": "© 2026 VOILÀ. All rights reserved.",
    
    // Common
    "common.search": "Search...",
    "common.no_results": "No results found for",
    "common.more_results": "+{count} more results",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("voila_language") as Language;
    return saved || "ru";
  });

  useEffect(() => {
    localStorage.setItem("voila_language", language);
  }, [language]);

  const t = (key: string): string => {
    const text = translations[language][key];
    return text !== undefined ? text : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}