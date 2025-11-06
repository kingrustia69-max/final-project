module.exports = (Sequelize, DataTypes) => {
    const teacher = Sequelize.define("teacher",{
        id:{
        type: DataTypes.INTEGER,
        allowNull: false
     },
     name: {
        type: DataTypes.STRING,
        allowNull: false
     },
     emeal:{
        type:DataTypes.STRING, 
        allowNull: false
        },
     phone: {
        type: DataTypes.STRING,
        allowNull: false
     },
     office: {
        type: DataTypes.STRING,
        allowNull: false
     },
     department_id: {
        type: DataTypes.INTEGER,
        allowNull: false
     }
    })
    teacher.associate= (models) => {
        teacher.hasMany(models.course)
        teacher.belongsTo(models.department)

     }
     return teacher
}