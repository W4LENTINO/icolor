-- Enable pgcrypto extension for password hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Insert the initial admin user with hashed password
-- Email: valentimcmbamu@gmail.com
-- Password: iamadminalright
INSERT INTO admins (email, password_hash, created_at)
VALUES (
  'valentimcmbamu@gmail.com',
  crypt('iamadminalright', gen_salt('bf')),
  NOW()
)
ON CONFLICT (email) DO NOTHING;
