module.exports = (Sequelize, DataTypes) => {
    const Department = Sequelize.define("Department",{
        desc:{
        type: DataTypes.INTEGER,
        allowNull: false
     },
     name: {
        type: DataTypes.STRING,
        allowNull: false
     },
     head_of_department:{
        type:DataTypes.STRING, 
        allowNull: false
     }
    })
    Department.associate= (models) => {
        Department.hasMany(models.Teacher)
        Department.hasMany(models.Course)

     }
     return Department
}