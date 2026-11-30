export async function GET() {
return Response.json({
success: true,
message: "Restaurant Orders API is working!",
orders: [],
});
}

export async function POST(request) {
try {
const order = await request.json();

if (!order.customerName || !order.items?.length) {
return Response.json(
{ success: false, message: "Customer name and items are required" },
{ status: 400 }
);
}

return Response.json({
success: true,
message: "Order placed successfully!",
order: {
...order,
orderDate: new Date().toISOString(),
},
});
} catch {
return Response.json(
{ success: false, message: "Invalid order data" },
{ status: 400 }
);
}
}