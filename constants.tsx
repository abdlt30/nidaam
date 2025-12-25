
export const APP_CONFIG = {
  currency: 'SAR',
  db_schema: {
    collections: {
      products: "Inventory items with tracking",
      sales: "Transaction records for POS",
      purchases: "Stock replenishment invoices",
      expenses: "Daily operational costs",
      employees: "Staff records and payroll",
      suppliers: "Vendor information"
    }
  }
};

export const SCHEMA_DOC = {
  "collections": {
    "products": {
      "id": "string (UID)",
      "name": "string",
      "barcode": "string (unique index)",
      "price": "number",
      "cost": "number",
      "stock": "number",
      "category_id": "string (ref: categories)",
      "image_url": "string"
    },
    "sales": {
      "id": "string",
      "items": "array<{product_id, qty, unit_price}>",
      "total": "number",
      "tax": "number",
      "created_at": "timestamp",
      "employee_id": "string (ref: employees)",
      "payment_mode": "enum(cash, card)"
    },
    "suppliers": {
       "id": "string",
       "name": "string",
       "phone": "string",
       "email": "string",
       "balance": "number"
    }
  }
};
