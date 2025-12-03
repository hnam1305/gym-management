const mongoose = require('mongoose')
const Member  = mongoose.model('Member')
const Plan = mongoose.model('Plan')
const PlanPT = mongoose.model('PlanPT')
const User = mongoose.model('User')

exports.viewAllMembers = async (req, res) => {
    try {
        const searchQuery = req.query.q;
        let queryCondition = {};
        if (searchQuery) {
            queryCondition = { name: { $regex: searchQuery, $options: 'i' } };
        } else {
            queryCondition = {};
        }
        const members = await Member.find(queryCondition)
            .populate('membership_plan_id', 'name')

        res.status(200).json(members);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


exports.createNewMember = async (req, res) => {
    try{
        const new_member = new Member(req.body)
        const member = await new_member.save()
        res.status(201).json(member)
    }catch (err){
        res.status(400).json({message: err.message})    
    }
}

exports.viewMemberBy_id = async (req, res) =>{
    try{
        const member = await Member.findById(req.params.id).populate    ('membership_plan_id', 'name price').populate('sale_id', 'full_name');
        
        if (!member){
            return res.status(404).json({message: 'Member not found'})
        }
        
        res.status(200).json(member)
    }catch (err){
        res.status(400).json({message: err.message})
    }
}

exports.updateMemberBy_id = async (req, res) => {
    try {
        const member = await Member.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true})
        .populate('sale_id', 'full_name')
        .populate('membership_plan_id', 'name')
        if (!member){
            return res.status(404).json({message: 'Member not found'})
        }
        res.status(200).json(member)
    }catch (err){
        res.status(400).json({message: err.message})
    }
}

exports.deleteMemberBy_id = async (req, res) => {
    try{
        const deleted_member = await Member.findByIdAndDelete(new mongoose.Types.ObjectId(req.params.id))
        if ( !deleted_member) return res.status(400).json({message: "Member not found"})
        res.status(200).json({
            message: 'Member deleted successfully',
            _id: req.params.id
    })
    }catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.viewAllStaff = async (req, res) => {
    try{
        const staff = await User.find({ role: { $in: ['pt', 'staff', 'admin', 'sale'] }, is_deleted: false });
        res.status(200).json(staff)
    }catch (err){
        res.status(500).json({message: err.message})
    }
}

exports.createNewStaff = async (req, res) =>{
    try {
        const new_staff = new User(req.body)
        const staff= await new_staff.save()
        res.status(201).json(staff)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.viewStaffBy_id = async (req, res) =>{
    try {
        const staff = await User.findById(req.params.id)
        if (!staff) return res.status(400).json({message: "Staff not found"})
        res.status(200).json(staff)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.updateStaffBy_id = async (req, res) =>{
    try {
        const staff = await User.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if (!staff) return res.status(400).json({message: "Staff not found"})
        res.status(200).json(staff)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.deleteStaffBy_id = async (req, res)=>{
    try {
        const id = req.params.id
        const staff = await User.findByIdAndUpdate(id, { is_deleted: true, deleted_at: new Date()}, {new:true});
        if (!staff) return res.status(400).json({message: "Staff not found"})
        res.status(200).json(staff)
    } catch (err) {
        res.status(500).json({message: err.message})
    }
}

exports.viewAllPlan = async (req, res)=>{
    try {
        const plans = await Plan.find({})
        if (plans.length === 0) return res.status(400).json({message: "No plans to show"})
        res.status(200).json(plans)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.createNewPlan = async (req, res)=>{
    try {
        const new_plan = new Plan(req.body)
        const plan = await new_plan.save()
        res.status(201).json(plan)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.viewPlanBy_id = async (req, res)=>{
    try {
        const plan = await Plan.findById(req.params.id)
        if (!plan) return res.status(400).json({message: "Plan not found"})
        res.status(200).json(plan)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.updatePlanBy_id = async (req, res)=>{
    try {
        const plan = await Plan.findByIdAndUpdate(req.params.id, req.body)
        if (!plan) return res.status(400).json({message: "Plan not found"})
        res.status(200).json(plan)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.deletePlanBy_id = async (req, res)=>{
    try {
        const plan = await Plan.findByIdAndDelete(req.params.id)
        if (!plan) return res.status(400).json({message: "Plan not found"})
        res.status(200).json(plan)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.viewAllPlan_pt = async (req, res)=>{
    try {
        const plan_pt = await PlanPT.find({})
        if (plan_pt.length === 0) return res.status(400).json({message: "Plan pt not found"})
        res.status(200).json(plan_pt)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.createNewPlan_pt = async (req, res)=>{
    try {
        const new_plan_pt = new PlanPT(req.body)
        const plan_pt = await new_plan_pt.save()
        res.status(200).json(plan_pt)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.viewPlan_pt_by_id = async (req, res)=>{
    try {
        const member_id = req.params.id
        
        const plan_pt = await PlanPT.find({member_id : member_id}).populate('member_id').populate('trainer_id')
        
        res.status(200).json(plan_pt)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.updatePlan_pt_by_id = async (req, res)=>{
    try {
        const plan_pt = await PlanPT.findByIdAndUpdate(req.params.id, req.body)
        if (!plan_pt) return res.status(400).json({message: "Plan pt not"})
        res.status(200).json(plan_pt)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.deletePlan_pt_by_id = async (req, res)=>{
    try {
        const deleted_plan_pt = await PlanPT.findByIdAndDelete(req.params.id)
        if (!deleted_plan_pt) return res.status(400).json({message: "Plan pt not found"})
        res.status(200).json(deleted_plan_pt)
    } catch (err) {
        res.status(400).json({message: err.message})
    }
}

exports.reassignPlans = async (req, res)=>{
    const trainerId = req.params.trainerId
    try {
        updatePlanPt = await PlanPT.updateMany({trainer_id: trainerId}, {$set :{trainer_id: null, trainer_deleted: true}})
        res.status(200).json(updatePlanPt)
    } catch (err) {
        console.log(err)
    }
}

exports.login = async (req, res)=>{
        try {
            const {username, password} = req.body
            const user = await User.findOne({username})
            if (!user) return res.status(401).json({message: "Invalid username!", success: false})
            if (user.password !== password) return res.status(401).json({ success: false, message: 'Invalid password' })
            

            const {password: delpw, ...userData} = user.toObject()
            res.status(200).json({success: true, message:'Login successful', user: userData})
        } catch (err) {
            res.status(500).json({message:err.message})
        }
    }