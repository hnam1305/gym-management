const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema(
{
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'staff','pt', 'sale'], required: true },
    full_name: { type: String },
    email: { type: String },
    phone: { type: String },
    status: { type: String, default: 'active', enum: ['active', 'inactive'] },
    is_deleted: { type: Boolean, default: false }
},
{ collection: 'users', timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);
