# Phase 01: Frontend Shell & UI Components

## 1. Phase Overview & Purpose

In Phase 1, we build the visual and interactive **Frontend UI Shell** using **React, TypeScript, and React Router**.

At this stage, the backend API and database are intentionally not connected yet. We use local mock data (in-memory arrays of products and mock cart items) to build and validate the user experience first.

Features built in this phase:
- **Global Navigation & Header:** Logo, search bar shell, category filters, cart item badge, and auth links.
- **Product Catalogue Page:** Grid layout with product cards displaying image, title, price, category badge, and "Add to Cart" button.
- **Product Detail View:** Image, stock indicator, detailed description, quantity selector.
- **Cart Page/Drawer:** Line items, quantity increment/decrement, line totals, subtotal, mock tax, total calculation, and "Proceed to Checkout".
- **Checkout Page:** Delivery address input form, mock payment method selector, order summary snapshot, and "Place Mock Order" button.
- **Authentication Pages:** Login and Registration form shells with client-side validation cues.

---

## 2. The QA Automation Perspective

As an automation engineer writing Playwright or Selenium scripts, you constantly interact with selectors and DOM trees. Building the UI yourself provides massive insights into why tests are stable or flaky:

| What you do in Playwright / Selenium | How React and HTML actually create it | QA Insight / Best Practice |
| :--- | :--- | :--- |
| `page.getByRole('button', { name: /add to cart/i })` | Semantic HTML `<button type="button">Add to Cart</button>` | Avoid using `<div onClick={...}>` for buttons. Semantic elements provide native keyboard accessibility and rock-solid test selectors. |
| `page.getByLabel('Email')` | `<label htmlFor="email">Email</label><input id="email" .../>` | Proper label-for associations give both screen readers and Playwright reliable locator targets. |
| `page.getByTestId('cart-count')` | `<span data-testid="cart-count">{cartItems.length}</span>` | Adding clean `data-testid` attributes to dynamic counters prevents fragile XPath or CSS selector paths. |
| Waiting for loading spinners to detach | React conditional rendering `{isLoading ? <Spinner /> : <ProductList />}` | Understand the exact state change that causes the DOM node to be removed from the tree. |

---

## 3. Architecture & Data Flow (Mock Stage)

```text
                 +-------------------------------+
                 |       Browser (React App)     |
                 +---------------+---------------+
                                 |
        +------------------------+------------------------+
        |                        |                        |
        v                        v                        v
+---------------+        +---------------+        +---------------+
|  Header / Nav |        | Current Page  |        | Cart Drawer   |
| (Cart badge)  |<-------| (Products UI) |------->| (Order Total) |
+---------------+        +---------------+        +---------------+
                                 ^
                                 | (State shared via React Context or state lifting)
                 +---------------+---------------+
                 |   mockProducts.ts (Mock Data) |
                 +-------------------------------+
```

---

## 4. Key React Concepts Explained Simply

### 1. What is a Component?
A React component is a TypeScript function that returns HTML-like markup (called **JSX**).
Instead of writing a huge 2,000-line HTML file, we break the UI into bite-sized, reusable pieces:
- `<Navbar />`
- `<ProductCard />`
- `<CartItem />`
- `<Button />`

### 2. What are Props?
Props (short for *properties*) are inputs passed into a component from its parent, exactly like arguments passed into a Java method:
```tsx
// Parent passes data to Child:
<ProductCard title="Wireless Mouse" price={1299} />

// Child receives and renders it:
function ProductCard(props: { title: string; price: number }) {
  return <div><h3>{props.title}</h3><p>₹{props.price}</p></div>;
}
```

### 3. What is State (`useState`)?
Props are read-only; **State** is data that changes over time based on user interactions (e.g., clicking "Add to Cart", typing in a search bar).
When state changes in React, React automatically re-renders the component to reflect the new data in the browser DOM.

### 4. What is Client-Side Routing?
In traditional websites, clicking a link (`/login`) causes the browser to request a brand new HTML page from the server (full page refresh).
With **React Router**, the browser never reloads the entire page. React intercepts the URL change and swaps out the view component in milliseconds, delivering an app-like experience.

---

## 5. File Structure for Phase 1

```text
frontend/src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Header, search bar, cart badge, auth links
│   │   └── Footer.tsx            # Disclaimer: "Mock E-Commerce Project"
│   ├── products/
│   │   ├── ProductCard.tsx       # Individual product card in catalogue
│   │   └── ProductGrid.tsx       # Responsive CSS grid of cards
│   ├── cart/
│   │   ├── CartDrawer.tsx        # Slide-over or modal showing items
│   │   └── CartItemRow.tsx       # Quantity controls (+/-) and remove button
│   └── common/
│       ├── Button.tsx            # Reusable button with variants
│       └── Input.tsx             # Accessible form input with error label
├── pages/
│   ├── HomePage.tsx              # Featured catalogue and banner
│   ├── ProductDetailPage.tsx     # Full description and specifications
│   ├── CartPage.tsx              # Dedicated cart overview
│   ├── CheckoutPage.tsx          # Multi-step checkout form
│   ├── LoginPage.tsx             # Login form
│   └── RegisterPage.tsx          # Registration form
├── context/
│   └── CartContext.tsx           # In-memory cart state (items, addItem, removeItem)
├── data/
│   └── mockProducts.ts           # 12 realistic mock tech/lifestyle products
├── styles/
│   └── index.css                 # CSS variables, modern aesthetics, responsive styles
├── App.tsx                       # Router configuration
└── main.tsx                      # Mounts App into #root
```

---

## 6. Verification Plan & QA Checks

### Manual Verification Scenarios
1. **Catalogue Display:**
   - Navigate to `/`.
   - Verify all 12 mock products render with images, prices in ₹ (INR), and category tags.
2. **Cart State Flow:**
   - Click "Add to Cart" on a product.
   - Verify the navbar badge increments from 0 &rarr; 1.
   - Open Cart; verify the product appears with quantity 1.
   - Click `+` button; verify quantity becomes 2 and line total doubles.
   - Click remove; verify item disappears and cart badge updates to 0.
3. **Checkout Validation:**
   - With items in cart, proceed to `/checkout`.
   - Verify delivery form fields (Name, Address, City, PIN, Phone).
   - Try submitting with empty fields; verify error messages highlight invalid inputs.
4. **Responsive Layout Check:**
   - Inspect via Chrome DevTools in Mobile view (375px width).
   - Verify navbar collapses or remains accessible and product cards wrap cleanly.

---

## 7. Learning Checkpoint & Self-Test Questions

1. *Why do we use mock data in Phase 1 instead of jumping straight to the backend?*
   *(Answer: It decouples UI development from server development. It allows us to finalize user interactions, visual layout, and component boundaries before worrying about databases and network failures).*
2. *What causes a React component to re-render?*
   *(Answer: A change in the component's state, a change in its props, or the re-render of its parent component).*
3. *Why is adding `data-testid` attributes beneficial for Playwright automation?*
   *(Answer: It provides unique, stable hooks that don't break when CSS styling or text phrasing changes).*
