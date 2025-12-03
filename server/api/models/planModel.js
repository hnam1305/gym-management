const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PlanSchema = new Schema(
{
    name: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: Number, required: true }, 
    description: { type: String }
},
{ collection: 'plans', timestamps: true }
);

module.exports = mongoose.model('Plan', PlanSchema);
