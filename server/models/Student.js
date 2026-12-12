const mongoose=require("mongoose");
const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        trim:true
    },
    email:{
        type:String,
         required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 8,
        select: false
    },
     // Academic Information
    college: {
        type: String,
        required: [true, "College name is required"]
    },
     degree: {
        type: String,
        required: [true, "Degree is required"]
    },
     branch: {
        type: String,
        required: [true, "Branch is required"]
    },

    currentYear: {
        type: Number,
        required: [true, "Current year is required"],
        min: 1,
        max: 4
    },

    graduationYear: {
        type: Number,
        required: [true, "Graduation year is required"]
    },

    cgpa: {
        type: Number,
        min: 0,
        max: 10
    },

    // Skills and Interests
    skills: {
        type: [String],
        default: []
    },

    interests: {
        type: [String],
        default: []
    },
    // User Role
    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student"
    }

}, {
    timestamps: true
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
