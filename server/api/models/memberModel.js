const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MemberSchema = new Schema(
  {
    name: { type: String, required: true },
    gender: { type: String },
    dob: { type: Date },
    phone: { type: String, required: true },
    email: { type: String },
    membership_plan_id: { type: Schema.Types.ObjectId, ref: 'Plan' }, 
    sale_id: { type: Schema.Types.ObjectId, ref: 'User' }, 
    start_date: { type: Date },
    end_date: { type: Date },
    status: { type: String, default: 'active' }
  },
  { collection: 'members', timestamps : true} 
);

module.exports = mongoose.model('Member', MemberSchema);
