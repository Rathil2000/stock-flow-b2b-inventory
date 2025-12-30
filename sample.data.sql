USE stockflow;


-- 1. Insert Company

INSERT INTO companies (id, name)
VALUES (1, 'Demo Company');


-- 2. Insert Warehouse

INSERT INTO warehouses (id, company_id, name)
VALUES (456, 1, 'Main Warehouse');


-- 3. Insert Product

INSERT INTO products (
  id,
  name,
  sku,
  price,
  low_stock_threshold
)
VALUES (
  123,
  'Widget A',
  'WID-001',
  99.99,
  20
);


-- 4. Insert Inventory (LOW STOCK)

INSERT INTO inventory (
  product_id,
  warehouse_id,
  quantity
)
VALUES (
  123,
  456,
  5
);


-- 5. Insert Supplier

INSERT INTO suppliers (
  id,
  name,
  contact_email
)
VALUES (
  789,
  'Supplier Corp',
  'orders@supplier.com'
);


-- 6. Map Product to Supplier

INSERT INTO product_suppliers (
  product_id,
  supplier_id
)
VALUES (
  123,
  789
);


-- 7. Insert Recent Sales (Last 30 Days)

INSERT INTO sales (
  product_id,
  warehouse_id,
  quantity,
  created_at
)
VALUES
  (123, 456, 2, NOW() - INTERVAL 10 DAY),
  (123, 456, 1, NOW() - INTERVAL 5 DAY);


-- 8. Inventory Change Log (Optional)

INSERT INTO inventory_logs (
  product_id,
  warehouse_id,
  change_qty,
  reason
)
VALUES
  (123, 456, -3, 'Customer Orders'),
  (123, 456, -1, 'Manual Adjustment');
