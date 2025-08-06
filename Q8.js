function calculateDiscount(price, customerType, isHoliday) {
  if (typeof price !== 'number' || price < 0) {
      return "Invalid price entry";
  }
  
  if (price < 5000) {
      return price;
  }
  
  let discount = 0;
  
  switch (customerType.toLowerCase()) {
      case 'regular':
          discount = 0.05;
          break;
      case 'member':
          discount = 0.10;
          break;
      case 'vip':
          discount = 0.20;
          break;
      default:
          return price;
  }
  
  if (isHoliday) {
      discount += 0.05;
  }
  
  fDiscount = Math.min(discount, 1);
  fPrice = price * (1 - fDiscount);
  
  return fPrice;
}

console.log(calculateDiscount(4000, 'VIP', true)); 