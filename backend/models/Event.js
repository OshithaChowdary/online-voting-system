const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: String,
  description: String,
  startTime: Date,
  endTime: Date,
  options: [String],
  votes: [{ userId: mongoose.Schema.Types.ObjectId, option: String }],
  registrations: [mongoose.Schema.Types.ObjectId],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

module.exports = mongoose.model('Event', EventSchema);
