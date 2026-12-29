import type { FalconActionResult } from "../types";
export const initSessionExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        session_id: "01234567-89ab-cdef-0123-456789abcdef",
        device_id: "0123456789abcdef0123456789abcdef",
        created_at: "2026-08-31T09:55:02Z",
        existing_aid_sessions: 0,
        offline_queued: false,
        pwd: "C:\\",
        scripts: [
          {
            command: "ls",
            description: "List the contents of a directory",
            examples: "ls C:\\Windows\\Temp",
            internal_only: false,
            runnable: true,
            sub_commands: [],
            args: [
              {
                arg_name: "Path",
                arg_type: "arg",
                command_level: "non-destructive",
                created_at: "2025-03-11T14:22:08Z",
                data_type: "string",
                default_value: "",
                description: "Directory to list",
                encoding: "",
                id: 1,
                options: [],
                required: false,
                requires_value: false,
                script_id: 1,
                sequence: 1,
                updated_at: "2025-03-11T14:22:08Z",
              },
            ],
          },
        ],
      },
    ],
  },
};

export const executeCommandExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        session_id: "01234567-89ab-cdef-0123-456789abcdef",
        cloud_request_id: "89abcdef-0123-4567-89ab-cdef01234567",
        queued_command_offline: false,
      },
    ],
  },
};

export const checkCommandStatusExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        session_id: "01234567-89ab-cdef-0123-456789abcdef",
        sequence_id: 0,
        complete: true,
        stdout:
          "Directory listing for C:\\Windows\\Temp\n\nName  Size  Modified\n----  ----  --------",
        stderr: "",
        base_command: "ls",
        task_id: "01234567-89ab-cdef-0123-456789abcdef",
      },
    ],
  },
};

export const listSessionFilesExamplePayload: FalconActionResult = {
  data: {
    resources: [
      {
        id: "0123456789abcdef0123456789abcdef",
        session_id: "01234567-89ab-cdef-0123-456789abcdef",
        name: "memdump.zip",
        sha256:
          "b5bb9d8014a0f9b1d61e21e796d78dccdf1352f23cd32812f4850b878ae4944c",
        size: 4821004,
        cloud_request_id: "89abcdef-0123-4567-89ab-cdef01234567",
        stage: "DONE",
        status: "complete",
        complete: true,
        progress: 100,
        error_message: "",
        created_at: "2026-08-31T10:02:44Z",
        updated_at: "2026-08-31T10:03:12Z",
        deleted_at: "2026-09-30T10:03:12Z",
      },
    ],
  },
};

export const deleteSessionExamplePayload: { data: string } = {
  data: "",
};
