import { toPng } from "html-to-image";

export async function exportElementAsPng(element: HTMLElement, fileName: string) {
  const dataUrl = await toPng(element, {
    backgroundColor: "#f8fffe",
    cacheBust: true,
    pixelRatio: 2,
  });

  const link = document.createElement("a");
  link.download = fileName;
  link.href = dataUrl;
  link.click();
}
