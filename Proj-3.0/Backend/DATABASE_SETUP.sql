-- Run this once in pgAdmin Query Tool if the newsflow database does not exist.
-- After the database is created, Spring Boot will create/update the tables automatically.

CREATE DATABASE newsflow;

-- Run the inserts below inside the newsflow database after Spring Boot starts once.
-- Demo credentials:
-- admin@newsflow.local / admin123
-- editor@newsflow.local / editor123
-- reader@newsflow.local / user123

INSERT INTO news_users (name, phone, email, password_hash, role, status, joined_at)
VALUES
('Admin User', '9999999999', 'admin@newsflow.local', 'JAvlGPq9JyTdtvBO6x2llnRI1+gxwIyPqCKAn3THIKk=', 3, 1, NOW()),
('Editor User', '8888888888', 'editor@newsflow.local', '715aH7lQVeDlbMz5ikHnhKEywU5/bhuiRDAvDnKym68=', 2, 1, NOW()),
('Reader User', '7777777777', 'reader@newsflow.local', '5gbjiw2MGbJM8O44CBgxYup81j/3kS27IrXoAyhrREY=', 1, 1, NOW())
ON CONFLICT (email) DO NOTHING;
