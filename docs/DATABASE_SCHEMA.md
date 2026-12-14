# COLA AI CUSTOMER SUPPORT — DATABASE SCHEMA

## 1. Overview
The database supports a secure multi-tenant customer support SaaS platform.

## 2. Main Tables

### users
- id: UUID, primary key
- email: unique, required
- password_hash: required
- role: admin, agent or customer
- created_at: timestamp

### stores
- id: UUID, primary key
- owner_id: UUID, references users
- name: required
- website_url: optional
- default_language: required
- created_at: timestamp

### customers
- id: UUID, primary key
- store_id: UUID, references stores
- name: optional
- email: optional
- created_at: timestamp

### conversations
- id: UUID, primary key
- store_id: UUID, references stores
- customer_id: UUID, references customers
- status: open, pending, resolved
- assigned_agent_id: optional user reference
- created_at: timestamp

### messages
- id: UUID, primary key
- conversation_id: UUID, references conversations
- sender_type: customer, AI or agent
- content: required
- language: required
- created_at: timestamp

### orders
- id: UUID, primary key
- store_id: UUID, references stores
- customer_id: UUID, references customers
- external_order_id: required
- order_status: verified status only
- created_at: timestamp

### shipments
- id: UUID, primary key
- order_id: UUID, references orders
- carrier: optional
- tracking_number: protected
- shipment_status: verified status only

### knowledge_base
- id: UUID, primary key
- store_id: UUID, references stores
- title: required
- content: required
- language: required
- updated_at: timestamp

### integrations
- id: UUID, primary key
- store_id: UUID, references stores
- provider: required
- connection_status: required
- credentials_reference: secure secret reference

### subscriptions
- id: UUID, primary key
- store_id: UUID, references stores
- plan_name: required
- status: required
- current_period_end: timestamp

### audit_logs
- id: UUID, primary key
- store_id: UUID, references stores
- actor_id: optional user reference
- action: required
- created_at: timestamp

## 3. Security Rules
- Every store's business data must be isolated by store_id.
- Enforce authorization on the server.
- Use Row Level Security where supported.
- Never store plain-text passwords or API secrets.
- Restrict access to personal customer information.
- Verify customers before disclosing order information.

## 4. Data Integrity
- Use foreign keys between related tables.
- Use unique identifiers.
- Add indexes to frequently searched fields.
- Define retention and deletion policies.

## 5. Status
This is the initial database design. Production migrations, security policies and automated tests are still required.
