---
name: "Stripe"
founded: 2010
founders: ["Patrick Collison", "John Collison"]
industry: "Payments"
revenue: "$14B+"
valuation: "$95B"
---

# What makes them interesting

Stripe made internet payments simple for developers. Before Stripe, integrating payment processing was a nightmare of compliance requirements, complex APIs, and unreliable systems. They turned it into **seven lines of code**.

The Collison brothers understood that developer experience was the key to winning in payments infrastructure. They built beautiful documentation, simple APIs, and handled all the complexity behind the scenes.

## The magic

```javascript
// This is all it took to accept payments
const stripe = Stripe('pk_test_...');
const {error} = await stripe.redirectToCheckout({
  sessionId: 'session_id'
});
```

Still the gold standard for payment infrastructure. Their success enabled the entire modern internet economy - from SaaS subscriptions to marketplace businesses.

## Why they won

- **Developer first**: Made the complex simple
- **Documentation**: Industry-leading docs and examples  
- **Reliability**: Just works, every time
- **Global**: Handled international complexity from day one