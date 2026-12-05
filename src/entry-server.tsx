import { renderToString } from "react-dom/server";
import App from "./App";

export function render(path: string) {
  const html = renderToString(<App ssrPath={path} />);

  return { html };
}
