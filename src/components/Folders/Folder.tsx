import React from "react";
import { FolderStructure } from "./data";

interface FolderProps {
  folder: FolderStructure;
}

// 📂 - folder open
// 📁 - folder close
// 📄 - file

const Folder: React.FC<FolderProps> = ({ folder }) => {
  const isOpen = true;

  const hasChildren = false; //

  return (
    <div style={{ marginLeft: 20 }}>
      {hasChildren && isOpen && (
        <div>
          {folder.children!.map((child, index) => (
            // TODO: // write your recursive logic
            <div>FILE</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Folder;
