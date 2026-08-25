# Payment Backend Integration TODO

This document outlines the required backend implementation for the premium purchase flow. The current phase has implemented the frontend UI only. Do NOT implement these items until the backend phase officially begins.

## 1. Supabase Project Setup
- [ ] Connect the Next.js application to the Supabase project.
- [ ] Define and implement Supabase migrations for the required tables.

## 2. Database Schema
- [ ] Create `customers` table (id, name, email, phone, organisation, city, state, created_at).
- [ ] Create `orders` table (id, customer_id, status, total_amount, currency, created_at, updated_at).
- [ ] Create `purchase_items` table (id, order_id, product_id, configuration_json, price).
- [ ] Create `payment_status` or transaction ledger table (id, order_id, gateway_transaction_id, status, amount, timestamp).

## 3. Payment Gateway Integration
- [ ] Select and configure the Indian Payment Gateway (e.g., Razorpay, Cashfree).
- [ ] Add gateway SDKs and properly secure gateway secrets (DO NOT expose in frontend).
- [ ] Implement order creation Edge Function (or server action) to generate gateway order IDs.
- [ ] Implement payment verification endpoint to validate transaction signatures.
- [ ] Implement gateway webhooks for asynchronous status updates.
- [ ] Ensure idempotency for all webhook handlers to prevent duplicate order processing.

## 4. Notifications & Post-Purchase Workflow
- [ ] Implement email confirmation to the customer upon successful payment.
- [ ] Implement admin notification for new orders.
- [ ] Define and integrate the product provisioning/onboarding workflow logic after payment success.

## 5. Future Phases
- [ ] International payment phase: Integrate a global payment gateway (e.g., Stripe) when the "International Payment" option goes live.
