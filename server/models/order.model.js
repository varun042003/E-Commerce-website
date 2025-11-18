const mongoose = require('mongoose');
const { Schema } = mongoose;

const OrderProductSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product' },
  name: String,
  price: Number,
  quantity: Number
});

const OrderSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  products: [OrderProductSchema],
  totalAmount: { type: Number, required: true },
  shippingAddress: {
    fullName: String,
    address1: String,
    address2: String,
    city: String,
    state: String,
    postalCode: String,
    country: String
  },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
