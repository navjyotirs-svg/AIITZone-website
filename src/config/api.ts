export const API_CONFIG = {
  /**
   * Base URL for the PHP Backend API.
   * In local development, you should run `php -S localhost:8000 -t backend` 
   * and this will default to targeting that.
   * In production, it will use the real domain via environment variables.
   */
  BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000/api",
  
  ENDPOINTS: {
    PAYMENT_CREATE_ORDER: "/payments/create-order.php",
    PAYMENT_VERIFY: "/payments/verify.php",
    ORDER_FULFILLMENT: "/orders/fulfillment.php",
    DOWNLOAD_FILE: "/downloads/file.php",
    PAYMENT_RECONCILE: "/payments/reconcile.php",
    CUSTOMER_ME: "/customer/me.php",
    CUSTOMER_PRODUCTS: "/customer/products.php",
    CUSTOMER_ORDERS: "/customer/orders.php",
    CUSTOMER_DOWNLOAD_TOKEN: "/customer/download-token.php",
    CUSTOMER_LOGOUT: "/customer/logout.php",
    CUSTOMER_ONBOARDING: "/customer/onboarding.php",
    AUTH_REQUEST_MAGIC_LINK: "/auth/request-magic-link.php",
    AUTH_MAGIC_LOGIN: "/auth/magic-login.php",
    CONTACT_SUBMIT: "/contact/submit.php",
    DEMO_REQUEST: "/demo/request.php",
    PRICING_REQUEST: "/pricing/request.php",
    CHAT_ASK: "/chat/ask.php",
    HEALTH: "/health.php"
  }
};

/**
 * Helper to build full API URLs safely
 */
export const getApiUrl = (endpoint: string) => {
  const base = API_CONFIG.BASE_URL.replace(/\/$/, "");
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  return `${base}${path}`;
};
