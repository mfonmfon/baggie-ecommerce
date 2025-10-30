-- Insert sample products
INSERT INTO public.products (name, description, price, image_url, category) VALUES
('Premium Leather Tote', 'Elegant leather tote bag perfect for everyday use', 299.99, '/luxury-leather-tote-bag.jpg', 'Tote'),
('Crossbody Messenger', 'Stylish crossbody bag with adjustable strap', 249.99, '/luxury-crossbody-bag.jpg', 'Crossbody'),
('Luxury Clutch', 'Sophisticated clutch for evening events', 199.99, '/luxury-clutch-bag.jpg', 'Clutch'),
('Hobo Shoulder Bag', 'Comfortable hobo style shoulder bag', 279.99, '/luxury-hobo-bag.jpg', 'Hobo'),
('Classic Satchel', 'Timeless satchel with structured design', 329.99, '/luxury-satchel-bag.jpg', 'Satchel'),
('Leather Shoulder Bag', 'Premium leather shoulder bag with gold accents', 349.99, '/luxury-shoulder-bag.jpg', 'Shoulder'),
('Leather Backpack', 'Sophisticated leather backpack for professionals', 399.99, '/luxury-leather-backpack.jpg', 'Backpack'),
('Executive Briefcase', 'Premium leather briefcase for business', 449.99, '/luxury-leather-briefcase.jpg', 'Briefcase');

-- Insert product colors
INSERT INTO public.product_colors (product_id, color_name, color_hex, image_url) 
SELECT id, 'Black', '#000000', '/luxury-leather-tote-bag.jpg' FROM public.products WHERE name = 'Premium Leather Tote'
UNION ALL
SELECT id, 'Brown', '#8B4513', '/luxury-leather-tote-bag.jpg' FROM public.products WHERE name = 'Premium Leather Tote'
UNION ALL
SELECT id, 'Tan', '#D2B48C', '/luxury-leather-tote-bag.jpg' FROM public.products WHERE name = 'Premium Leather Tote'
UNION ALL
SELECT id, 'Black', '#000000', '/luxury-crossbody-bag.jpg' FROM public.products WHERE name = 'Crossbody Messenger'
UNION ALL
SELECT id, 'Navy', '#000080', '/luxury-crossbody-bag.jpg' FROM public.products WHERE name = 'Crossbody Messenger'
UNION ALL
SELECT id, 'Black', '#000000', '/luxury-clutch-bag.jpg' FROM public.products WHERE name = 'Luxury Clutch'
UNION ALL
SELECT id, 'Gold', '#FFD700', '/luxury-clutch-bag.jpg' FROM public.products WHERE name = 'Luxury Clutch';
