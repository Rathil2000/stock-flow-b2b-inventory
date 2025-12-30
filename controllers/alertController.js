import { getStockAlertData } from "../models/alertModel.js";

export const getStockAlert = async(req,res)=> {
    try{
        const company_id = req.params.companyId
        const [results] = await getStockAlertData(company_id);
        const alerts = results.map((result)=>({
            product_id: result.product_id,
            product_name: result.product_name,
            sku: result.sku,
            warehouse_id: result.warehouse_id,
            warehouse_name: result.warehouse_name,
            current_stock: result.current_stock,
            threshold: result.threshold,
            days_until_stockout: Math.ceil(result.current_stock / 0.42),
            supplier: {
                id: result.supplier_id,
                name: result.supplier_name,
                contact_email: result.contact_email
        }}))
        return res.status(200).json({alerts, total_alerts:alerts.length})
    }catch(err){
        throw err;
    }
}