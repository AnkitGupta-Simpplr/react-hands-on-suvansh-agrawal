export interface FolderStructure {
  name: string;
  children?: FolderStructure[];
}

export const folderStructure: FolderStructure = {
  name: "root",
  children: [
    {
      name: "src",
      children: [
        { name: "index.tsx" },
        { name: "App.tsx" },
        {
          name: "components",
          children: [{ name: "Folder.tsx" }],
        },
      ],
    },
    {
      name: "public",
      children: [{ name: "index.html" }],
    },
    { name: "package.json" },
  ],
};
