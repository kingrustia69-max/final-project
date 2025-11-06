module.exports = (Sequelize, DataTypes) => {
    const Attendance = Sequelize.define("Attendance",{
        id:{
        type: DataTypes.INTEGER,
        allowNull: false
     },
     enroll_id: {
        type: DataTypes.INTEGER,
        allowNull: false
     },
     attendance_date:{
        type:DataTypes.DATE, 
        allowNull: false
        },
     status: {
        type: DataTypes.STRING,
        allowNull: false
     },
     remarks: {
        type: DataTypes.STRING,
        allowNull: false
     }
   
    })
    Attendance.associate= (models) => {
        Attendance.belongsTo(models.Enrol)
     }
     return Attendance
}