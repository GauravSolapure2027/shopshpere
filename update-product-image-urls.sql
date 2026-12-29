-- ShopSphere product image URL mapping
-- FIRST verify you are connected to the product database:
--   \\dt
--   \\d products
-- This script assumes table products and column image_url.
-- Run only after confirming those names in your database.

BEGIN;

UPDATE products SET image_url = '/images/samsung-s25.jpg' WHERE id IN (1, 2);
UPDATE products SET image_url = '/images/dell-inspiron-15.jpg' WHERE id = 3;
UPDATE products SET image_url = '/images/ipad-air.jpg' WHERE id = 4;
UPDATE products SET image_url = '/images/men-shirt.jpg' WHERE id = 5;
UPDATE products SET image_url = '/images/summer-dress.jpg' WHERE id = 6;
UPDATE products SET image_url = '/images/nike-shoes.jpg' WHERE id = 7;
UPDATE products SET image_url = '/images/philips-air-fryer.jpg' WHERE id = 8;
UPDATE products SET image_url = '/images/prestige-cooker.jpg' WHERE id = 9;
UPDATE products SET image_url = '/images/coffee-table.jpg' WHERE id = 10;
UPDATE products SET image_url = '/images/cetaphil-facewash.jpg' WHERE id = 11;
UPDATE products SET image_url = '/images/lakme-sunscreen.jpg' WHERE id = 12;
UPDATE products SET image_url = '/images/yonex-racket.jpg' WHERE id = 13;
UPDATE products SET image_url = '/images/yoga-mat.jpg' WHERE id = 14;
UPDATE products SET image_url = '/images/clean-code.jpg' WHERE id = 15;
UPDATE products SET image_url = '/images/java-notebook.jpg' WHERE id = 16;

COMMIT;

SELECT id, name, image_url FROM products ORDER BY id;
