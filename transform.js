function transform(line) {
    var values = line.split(',');          // Split CSV line by comma
    var obj = new Object();
    obj.order_id = values[0];              // Order ID
    obj.customer_name = values[1];         // Customer name
    obj.product = values[2];               // Product name
    obj.quantity = parseInt(values[3]);    // Quantity as integer
    obj.price = parseFloat(values[4]);     // Price as float
    obj.order_date = values[5];            // Order date as string (no transformation)
    obj.total_amount = obj.quantity * obj.price; // Compute total_amount
    var jsonString = JSON.stringify(obj);  // Convert object to JSON string
    return jsonString;
}
