export const removeWatermark = () => {
  const ids: string[] = [];
  const iframes = document.body.querySelectorAll("iframe");
  iframes.forEach((iframe) => {
    if (iframe.id.startsWith("sb__open-sandbox")) ids.push(iframe.id);
  });
  for (const id of ids) {
    const node = document.createElement("div");
    node.style.setProperty("display", "none", "important");
    node.id = id;
    document.getElementById(id)?.remove();
    document.body.appendChild(node);
  }
};
