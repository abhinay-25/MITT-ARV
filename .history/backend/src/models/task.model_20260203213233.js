const mongoose = require('mongoose');

const historySchema = new mongoose.Schema(
  {
    fromStage: {
      type: String,
      required: true
    },
    toStage: {
      type: String,
      required: true
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    comment: {
      type: String
    }
  },
  {
    _id: false
  }
);

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    currentStage: {
      type: String,
      required: true
    },
    history: [historySchema]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Task', taskSchema);
