const bases = {
  users: import.meta.env.VITE_USER_API || 'http://localhost:8085/api',
  products: import.meta.env.VITE_PRODUCT_API || 'http://localhost:8086/api',
  orders: import.meta.env.VITE_ORDER_API || 'http://localhost:8087/api',
  payments: import.meta.env.VITE_PAYMENT_API || 'http://localhost:8088/api',
};
async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  const body = await response.json().catch(() => null)
  if (!response.ok) {
    const message = body?.message || body?.error || body?.detail || `Request failed (${response.status})`
    throw new Error(message)
  }
  return body
}
const json = (method, data) => ({ method, body: JSON.stringify(data) })

export const api = {
  getProducts: () => request(`${bases.products}/products`),
  getProduct: id => request(`${bases.products}/products/${id}`),
  searchProducts: keyword => request(`${bases.products}/products/search?keyword=${encodeURIComponent(keyword)}`),
  getCategory: category => request(`${bases.products}/products/category/${encodeURIComponent(category)}`),
  getUsers: () => request(`${bases.users}/users`),
  createUser: data => request(`${bases.users}/users`, json('POST', data)),
  createOrder: data => request(`${bases.orders}/orders`, json('POST', data)),
  getCustomerOrders: id => request(`${bases.orders}/orders/customer/${id}`),
  createCodPayment: data => request(`${bases.payments}/payments`, json('POST', data)),
  createRazorpayOrder: data => request(`${bases.payments}/payments/razorpay/orders`, json('POST', data)),
  verifyOrderPayment: (orderId, data) => request(`${bases.orders}/orders/${orderId}/payment/verify`, json('POST', data)),
}
export const loadRazorpay = () => new Promise(resolve => {
  if (window.Razorpay) return resolve(true)
  const script = document.createElement('script')
  script.src = 'https://checkout.razorpay.com/v1/checkout.js'
  script.onload = () => resolve(true)
  script.onerror = () => resolve(false)
  document.body.appendChild(script)
})
