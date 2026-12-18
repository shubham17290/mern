/**
 * Central error handling for Mongoose / MongoDB errors.
 * -------------------------------------------------------
 * Converts technical errors into short, user-friendly messages:
 * - ValidationError  -> one custom message per failing field
 * - CastError        -> "age must be a valid number. Received: ..."
 * - Duplicate key    -> 'email "x@y.com" already exists. ...' (E11000)
 * - Connection error -> "Could not connect to MongoDB. ..."
 */

// Friendly wording for each Mongoose cast kind
const CAST_EXPECTATIONS = {
  ObjectId: "a valid MongoDB id",
  Number: "a valid number",
  Boolean: "a valid true/false value",
  Date: "a valid date",
  String: "a string",
  Array: "an array",
};

function formatCastError(err) {
  const expected = CAST_EXPECTATIONS[err.kind] || "a valid value";
  return `${err.path} must be ${expected}. Received: ${JSON.stringify(err.value)}`;
}

function formatValidationError(err) {
  return Object.values(err.errors || {})
    .map((fieldError) =>
      fieldError.name === "CastError"
        ? formatCastError(fieldError)
        : `${fieldError.path}: ${fieldError.message}`
    )
    .join("\n");
}

function formatDuplicateKeyError(err) {
  const field = Object.keys(err.keyPattern || {})[0];

  if (!field) {
    return "This value already exists. Please use a different one.";
  }

  const value = err.keyValue ? err.keyValue[field] : "";
  return `${field} "${value}" already exists. Please use a different ${field}.`;
}

function formatConnectionError(err) {
  const connectionErrorNames = [
    "MongooseServerSelectionError",
    "MongoServerSelectionError",
    "MongoNetworkError",
  ];

  if (
    connectionErrorNames.includes(err.name) ||
    String(err.message || "").includes("ECONNREFUSED")
  ) {
    return "Could not connect to MongoDB. Please make sure MongoDB is running and MONGO_URI is correct.";
  }

  return null;
}

// Returns a user-friendly message string for any error.
function formatError(err) {
  if (!err) {
    return "Unknown error";
  }

  if (err.name === "ValidationError" && err.errors) {
    return formatValidationError(err);
  }

  if (err.name === "CastError") {
    return formatCastError(err);
  }

  if (err.code === 11000) {
    return formatDuplicateKeyError(err);
  }

  const connectionMessage = formatConnectionError(err);
  if (connectionMessage) {
    return connectionMessage;
  }

  return err.message || String(err);
}

// Logs a friendly message (with optional context label) and returns it.
function handleError(err, context = "") {
  const message = formatError(err);
  console.error(context ? `${context}\n${message}` : message);
  return message;
}

module.exports = { formatError, handleError };
