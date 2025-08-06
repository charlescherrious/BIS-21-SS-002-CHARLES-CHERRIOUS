let Literal = {
    orderID: "ORD-2025-00456",
    customer: {
      id: " Cust-1001",
      name: "Joe Doe",
      email: "joe.doe@gmail.com"
    },
    address:{
        street: "45 independence Drive", 
        city: "Lilongwe",
        country: "Malawi",
        Postalcode: "265"
    },
    items: [
      {
        productID: "P-001",
        name: "WirelessMouse",
        Quantity:2,
        Price:7500

      },
      {
        productID: "P-002",
        name: "Mechanical Keyboard",
        Quantity:1,
        Price:25500
      }
    ],
    payments: {
      method: "Mobile Money",
      phone:"0994541355",
      transid:"tnbt7777",
      success :true
    },
    delivery:{
        method: "Courier",
        status: "in transist",
        estimatedDelivery: "2025-07-09"
    },
    discountCodes: ["NewUser10", "FreeShip"],
    orderTotal: 40500,
    createdAt: "2025-08-04T08:25:00Z",
    updatedAt: "2025-08-05T09:00:00Z",
    
  };


  class Order {
    constructor(orderID, customer, address, items, payments, delivery, discountCodes, orderTotal, createdAt, updatedAt) {
      this.orderID = orderID;
      this.customer = customer;
      this.address = address;
      this.items = items;
      this.payments = payments;
      this.delivery = delivery;
      this.discountCodes = discountCodes;
      this.orderTotal = orderTotal;
      this.createdAt = createdAt;
      this.updatedAt = updatedAt;
    }
  
    addItem(productID, name, quantity, price) {
      this.items.push({
        productID,
        name,
        Quantity: quantity,
        Price: price
      });
      this.updateOrderTotal();
      this.updateTimestamp();
    }
  
    updateTransactionId(newId) {
      this.payments.transid = newId;
      this.updateTimestamp();
    }
  
    updateOrderTotal() {
      this.orderTotal = this.items.reduce((total, item) => total + (item.Quantity * item.Price), 0);
    }
  
    updateTimestamp() {
      this.updatedAt = new Date().toISOString();
    }
  }
  
  // Create instance from the original data
  const order = new Order({
    orderID: "ORD-2025-00456",
    customer: {
      id: " Cust-1001",
      name: "Joe Doe",
      email: "joe.doe@gmail.com"
    },
    address: {
      street: "45 independence Drive", 
      city: "Lilongwe",
      country: "Malawi",
      Postalcode: "265"
    },
    items: [
      {
        productID: "P-001",
        name: "WirelessMouse",
        Quantity: 2,
        Price: 7500
      },
      {
        productID: "P-002",
        name: "Mechanical Keyboard",
        Quantity: 1,
        Price: 25500
      }
    ],
    payments: {
      method: "Mobile Money",
      phone: "0994541355",
      transid: "tnbt7777",
      success: true
    },
    delivery: {
      method: "Courier",
      status: "in transist",
      estimatedDelivery: "2025-07-09"
    },
    discountCodes: ["NewUser10", "FreeShip"],
    orderTotal: 40500,
    createdAt: "2025-08-04T08:25:00Z",
    updatedAt: "2025-08-05T09:00:00Z"
  });
  
  // Perform the requested updates
  order.addItem("P-003", "Bluetooth Headphones", 1, 12000);
  order.updateTransactionId("tnbt8888");
  
  console.log(order);