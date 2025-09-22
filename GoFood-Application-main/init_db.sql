CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(200)
);

CREATE TABLE items (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  image_url TEXT
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  total NUMERIC(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  item_id INT REFERENCES items(id),
  qty INT NOT NULL,
  price NUMERIC(10,2) NOT NULL
);

INSERT INTO items (name, description, price, image_url) VALUES
('Margherita Pizza','Classic cheese pizza',299.00,'/images/pizza1.jpg'),
('Veg Burger','Veg patty with lettuce and tomato',149.00,'/images/burger1.jpg'),
('Pasta Alfredo','Creamy white sauce pasta',199.00,'/images/pasta1.jpg');
