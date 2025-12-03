const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const PlanPTSchema = new Schema(
{
    member_id: { type: Schema.Types.ObjectId, ref: 'Member', required: true },
    trainer_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    start_time: { type: String, required: true },
    end_time: { type: String, required: true },
    status: { type: String, default: 'booked' },
    notes: { type: String },
    trainer_deleted: { type: Boolean, default: false}
},
{ collection: 'plan_pt', timestamps: true }
);

module.exports = mongoose.model('PlanPT', PlanPTSchema);
