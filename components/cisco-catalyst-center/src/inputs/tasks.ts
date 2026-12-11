import { input, util } from "@prismatic-io/spectral";
import { connection } from "./common";

const taskId = input({
  label: "Task ID",
  type: "string",
  required: true,
  comments:
    "The UUID of the task. Catalyst Center returns a task ID from operations that run asynchronously, such as adding a device or creating a site.",
  placeholder: "Enter task ID",
  example: "e5f6a7b8-c9d0-4123-8e4f-5a6b7c8d9e0f",
  clean: util.types.toString,
});

const executionId = input({
  label: "Execution ID",
  type: "string",
  required: true,
  comments:
    "The execution UUID Catalyst Center returned from a site or device-to-site assignment operation.",
  placeholder: "Enter execution ID",
  example: "c9d0e1f2-a3b4-4567-8c8d-9e0f1a2b3c4d",
  clean: util.types.toString,
});

export const getTaskInputs = {
  connection,
  taskId,
};

export const getTaskTreeInputs = {
  connection,
  taskId,
};

export const getExecutionStatusInputs = {
  connection,
  executionId,
};
