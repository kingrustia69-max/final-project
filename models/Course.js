module.exports = (Sequelize, DataTypes) => {
    const Course = Sequelize.define("Course",{
        id:{
        type: DataTypes.INTEGER,
        allowNull: false
     },
     discription: {
        type: DataTypes.STRING,
        allowNull: false
     },
     credits:{
        type:DataTypes.INTEGER, 
        allowNull: false
        },
     department_id: {
        type: DataTypes.INTEGER,
        allowNull: false
     },
     teacher_id: {
        type: DataTypes.INTEGER,
        allowNull: false
     },
     semester: {
        type: DataTypes.STRING,
        allowNull: false
     }
    })
    Course.associate= (models) => {
        Course.hasMany(models.Enrol)
        Course.belongsTo(models.Teacher)
        Course.belongsTo(models.Department)
        

     }
     return Course
}