module.exports = (Sequelize, DataTypes) => {
    const Student = Sequelize.define("Student",{
        id:{
        type: DataTypes.INTEGER,
        allowNull: false
     },
     name: {
        type: DataTypes.STRING,
        allowNull: false
     },
     emeil:{
        type:DataTypes.STRING, 
        allowNull: false
        },
     dob: {
        type: DataTypes.DATE,
        allowNull: false
     },
     gender: {
        type: DataTypes.STRING,
        allowNull: false
     },
     phone: {
        type: DataTypes.STRING,
        allowNull: false
     },
     address: {
        type: DataTypes.STRING,
        allowNull: false
     }
    })
    Student.associate= (models) => {
        Student.hasMany(models.Enrol)

     }
     return Student
}