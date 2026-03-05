CREATE TABLE IF NOT EXISTS certificates (
  id SERIAL PRIMARY KEY,
  certification_id VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  issue_date VARCHAR(255) NOT NULL,
  track VARCHAR(255) NOT NULL,
  programme VARCHAR(255) NOT NULL,
  nova VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_certificates_certification_id ON certificates(certification_id);

CREATE INDEX IF NOT EXISTS idx_certificates_email_phone ON certificates(email, phone);