# Security Specification for Oriccia Web Catalog & Admin System

This document outlines the security architecture and rules verification for our Firestore database, which stores invitation designs and captured customer leads.

## 1. Data Invariants

1. **Design Integrity**: Every design record must contain an `id`, `name`, `description`, `image`, `categories`, `price`, `demoUrl`, and `tags`.
2. **Lead Privacy**: Only verified administrative users (whose UID exists in `/admins/{adminId}`) may read, search, or list customer leads.
3. **Role Enforcement**: No user may grant themselves administrative privileges. Administrative status is verified exclusively via database exists check on `/admins/{uid}`.
4. **Id Integrity**: All document IDs must conform to alphanumeric characters and dashes (`^[a-zA-Z0-9_\-]+$`) and be limited in length to 128 characters.
5. **Length/Size Hardening**: Input fields are strictly bounded (e.g. `description` ≤ 2000 chars, `image` ≤ 2048 chars) to guard against Denial of Wallet (resource exhaustion) attacks.

---

## 2. The "Dirty Dozen" Attack Payloads

These 12 test payloads simulate malicious write operations that the security rules must reject (`PERMISSION_DENIED`).

### Attack Pillar 1: Identity Spoofing & RBAC Bypass
1. **Unauthenticated Design Write** (Anonymous write to catalog)
2. **Self-Admin Escalation** (Attempting to write to `/admins/{uid}` to register self as admin)
3. **Unverified User Design Deletion** (Attempting to delete a design from the catalog as a non-admin)

### Attack Pillar 2: Schema Modification & Ghost Fields
4. **Design with Ghost Fields** (Attempting to inject `isApproved` or `isPremiumAdmin` into a design payload)
5. **Lead with Ghost Fields** (Injecting internal routing properties into lead contact submissions)
6. **Design with Missing Required Field** (Omit `price` or `image` during creation)

### Attack Pillar 3: Input & ID Poisoning
7. **Junk Character Path ID** (Writing a design with `id` set to standard script injection tags or 20KB junk string)
8. **Massive Payload Write** (Injecting 2MB string for `description` or `message` to waste resource limits)
9. **Negative/Over-sized Array Bounds** (Supplying an array with 1,000 tag elements)

### Attack Pillar 4: Information Disclosure & Privileged Reads
10. **Unauthenticated Leads Scraper** (Attempting to query/list all items in `/leads`)
11. **Malicious Get admin-status** (Reading another user's document in `/admins` to map out administrative accounts)
12. **Bypassing Query Filter** (Querying `/leads` without passing through the admin validator block)

---

## 3. Security Rules Validation Verification

All tests run against `/firestore.rules` must verify that the above operations are blocked with a `PERMISSION_DENIED` response, ensuring a Zero-Trust implementation.
