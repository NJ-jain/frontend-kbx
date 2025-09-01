import mongoose from 'mongoose';


const optionSchema = new mongoose.Schema(
{
label: { type: String, required: true }, // e.g., 'A', 'B', 'C', 'D'
text: { type: String, required: true }
},
{ _id: false }
);


const questionSchema = new mongoose.Schema(
{
questionText: { type: String, required: true, trim: true },
options: {
type: [optionSchema],
validate: {
validator: (v) => Array.isArray(v) && v.length === 4,
message: 'Exactly 4 options are required.'
}
},
correctIndex: { type: Number, required: true, min: 0, max: 3 },
difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
category: { type: String, default: 'general' },
targetAudience: { type: String, enum: ['male', 'female', 'kids'], default: 'male' },
isActive: { type: Boolean, default: true },
deletedAt: { type: Date, default: null }
},
{ timestamps: true }
);


questionSchema.methods.toPublic = function () {
const obj = this.toObject();
delete obj.deletedAt;
return obj;
};


export const Question = mongoose.model('Question', questionSchema);