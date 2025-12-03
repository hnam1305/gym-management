const gymBuilder = require('../controllers/gymController')


module.exports = app => {

    app.route('/api/member')
        .get(gymBuilder.viewAllMembers)
        .post(gymBuilder.createNewMember)
        
    app.route('/api/member/:id')
        .get(gymBuilder.viewMemberBy_id)
        .put(gymBuilder.updateMemberBy_id)
        .delete(gymBuilder.deleteMemberBy_id)



    app.route('/api/staff')
        .get(gymBuilder.viewAllStaff)
        .post(gymBuilder.createNewStaff)

    app.route('/api/staff/:id')
        .get(gymBuilder.viewStaffBy_id)
        .put(gymBuilder.updateStaffBy_id)
        .delete(gymBuilder.deleteStaffBy_id)

    app.route('/api/plan')
        .get(gymBuilder.viewAllPlan)
        .post(gymBuilder.createNewPlan)

    app.route('/api/plan/:id')
        .get(gymBuilder.viewPlanBy_id)
        .put(gymBuilder.updatePlanBy_id)
        .delete(gymBuilder.deletePlanBy_id)

    app.route('/api/plan_pt')
        .get(gymBuilder.viewAllPlan_pt)
        .post(gymBuilder.createNewPlan_pt)

    app.route('/api/plan_pt/:id')
        .get(gymBuilder.viewPlan_pt_by_id)
        .put(gymBuilder.updatePlan_pt_by_id)
        .delete(gymBuilder.deletePlan_pt_by_id)
    
    app.route('/api/plan_pt/reassign/:trainerId')
        .put(gymBuilder.reassignPlans)



    app.route('/api/login')
        .post(gymBuilder.login)
}
