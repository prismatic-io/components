import { action, PerformSafety } from "@prismatic-io/spectral";
import { minimatch } from "minimatch";
import { listDirectoryInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { listDirectoryExamplePayload } from "../../examplePayloads";

const listDirectory = action({
  display: {
    label: "List Directory",
    description:
      "Lists files and directories in a directory on an SFTP server. Optionally lists files in subdirectories.",
  },
  perform: async (
    context,
    { connection, path, pattern, includeSubdirectories, includeDirectories },
  ) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);

    try {
      const listDirectoryFilesRecursive = async (
        currentPath: string,
      ): Promise<string[]> => {
        const fileList = await sftp.list(currentPath, (file) =>
          pattern ? minimatch(file.name, pattern) : true,
        );

        const results: string[] = [];

        for (const file of fileList) {
          const fullPath = `${currentPath}/${file.name}`.replace(/\/+/g, "/");
          if (file.type === "d") {
            if (includeDirectories) {
              results.push(fullPath);
            }
            const subDirFiles = await listDirectoryFilesRecursive(fullPath);
            results.push(...subDirFiles);
          } else {
            results.push(fullPath);
          }
        }

        return results.sort();
      };

      const listDirectoryFiles = async (
        currentPath: string,
      ): Promise<string[]> => {
        const fileList = await sftp.list(currentPath, (file) =>
          pattern ? minimatch(file.name, pattern) : true,
        );

        return fileList
          .filter(({ type }) => (includeDirectories ? true : type !== "d"))
          .map(({ name }) => name)
          .sort();
      };

      const allFiles = includeSubdirectories
        ? await listDirectoryFilesRecursive(path)
        : await listDirectoryFiles(path);

      return {
        data: allFiles,
      };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => listDirectoryExamplePayload,
  inputs: listDirectoryInputs,
  examplePayload: listDirectoryExamplePayload,
});

export default listDirectory;
