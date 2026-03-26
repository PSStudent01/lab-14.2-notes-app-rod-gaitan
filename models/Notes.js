import mongoose, { Schema } from "mongoose"; // Imports 'mongoose' library and extracts 'Schema' class

// This is the model you will be modifying
const noteSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  user: {
    type: Schema.Types.ObjectId,  // 'Schema' = the class we use to define the shape/structure of the data for 'user'.
    ref: 'User',
    required: true,
  }
});

const Note = mongoose.model("Note", noteSchema);

export default Note;
