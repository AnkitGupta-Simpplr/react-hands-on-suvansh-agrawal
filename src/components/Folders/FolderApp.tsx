import React from "react";
import { folderStructure } from "./data";
import Folder from "./Folder";

export const FolderApp: React.FC = () => {
  return (
    <div>
      <h1>Nested Folder Structure</h1>
      <Folder folder={folderStructure} />
    </div>
  );
};
