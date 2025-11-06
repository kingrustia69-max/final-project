module.exports = (Sequelize, DataTypes) => {
    const Enrol = Sequelize.define("Enrol",{
        id:{
        type: DataTypes.INTEGER,
        allowNull: false
     },
     student: {
        type: DataTypes.INTEGER,
        allowNull: false
     },
     course_id:{
        type:DataTypes.INTEGER, 
        allowNull: false
        },
     enrollment_date: {
        type: DataTypes.DATE,
        allowNull: false
     },
     status: {
        type: DataTypes.STRING,
        allowNull: false
     }
   
    })
    Enrol.associate= (models) => {
        Enrol.hasMany(models.Attendance)
        Enrol.belongsTo(models.Student)
        Enrol.belongsTo(models.Course)
     }
     return Enrol
}