-- Remove the CRM (contacts, tags, notes, email logs, travellers).
-- WARNING: this permanently deletes all CRM data. Bookings and users are untouched.
-- Child tables first; dropping a table also drops its own foreign keys.
DROP TABLE IF EXISTS "crm_contact_tags";
DROP TABLE IF EXISTS "crm_notes";
DROP TABLE IF EXISTS "crm_email_logs";
DROP TABLE IF EXISTS "travellers";
DROP TABLE IF EXISTS "crm_tags";
DROP TABLE IF EXISTS "crm_contacts";
