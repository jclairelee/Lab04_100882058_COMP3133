const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },

  username: {
    type: String,
    required: true,
    minlength: [4, "Username must be at least 4 characters"],
    maxlength: [100, "Username must be at most 100 characters"],
  },

  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
  },

  address: {
    city: {
      type: String,
      required: true,
      match: [/^[A-Za-z\s]+$/, "City must contain only alphabets and spaces"],
    },
    zipcode: {
      type: String,
      required: true,
      match: [/^\d{5}-\d{4}$/, "Zipcode must be in DDDDD-DDDD format"],
    },
  },

  phone: {
    type: String,
    required: true,
    match: [/^\d-\d{3}-\d{3}-\d{4}$/, "Phone must be in D-DDD-DDD-DDD format"],
  },

  website: {
    type: String,
    required: true,
    match: [/^https?:\/\/.+/, "Website must start with http or https"],
  },
});

module.exports = mongoose.model("User", userSchema);
