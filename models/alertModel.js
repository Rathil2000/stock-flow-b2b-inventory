import { pool } from "../config/db.js";

export const getStockAlertData = async (id) => {
    const [rows] = await pool.query(`SELECT
        p.id AS product_id,
        p.name AS product_name,
        p.sku,
        w.id AS warehouse_id,
        w.name AS warehouse_name,
        i.quantity AS current_stock,
        p.low_stock_threshold AS threshold,
        s.id AS supplier_id,
        s.name AS supplier_name,
        s.contact_email
        FROM inventory i
        JOIN products p ON p.id = i.product_id
        JOIN warehouses w ON w.id = i.warehouse_id
        JOIN product_suppliers ps ON ps.product_id = p.id
        JOIN suppliers s ON s.id = ps.supplier_id
        WHERE w.company_id = ?
        AND i.quantity < p.low_stock_threshold
        AND EXISTS (
        SELECT 1 FROM sales sa
        WHERE sa.product_id = p.id
        AND sa.created_at >= NOW() - INTERVAL 30 DAY)`,[id]);
    return [rows];
}