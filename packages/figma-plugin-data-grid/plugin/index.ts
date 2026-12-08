import { generateDataGrid } from "./handlers/generate-data-grid.js";
import { showToast } from "./utils/toast.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- needed for typing
const MESSAGE_HANDLERS: Record<string, (data?: any) => Promise<void>> = {
  "generate-data-grid": generateDataGrid,
};

runPlugin();

async function runPlugin() {
  // width = "sm" breakpoint - 1
  figma.showUI(__html__, { width: 768, height: 560 });

  figma.ui.onmessage = async (msg) => {
    const handler = MESSAGE_HANDLERS[msg.type];
    if (!handler) return;

    try {
      await handler(msg.data);
    } catch (e) {
      // eslint-disable-next-line no-console -- error should be logged
      console.error(e);
      showToast(e as Error);
    } finally {
      // always notify the UI when a message is handled (e.g. to stop loading indicators)
      figma.ui.postMessage({ type: `${msg.type}-done` });
    }
  };
}
