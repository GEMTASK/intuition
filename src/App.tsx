import type Icon from "./components/icon";

import clients from "./components/desktop/clients";

import Desktop from "./components/desktop";
import { Menu } from "./components";

import "./App.css";

type Client = {
  icon?: React.ComponentProps<typeof Icon>["icon"];
  title: string;
  position?: { x: number; y: number };
  size: { width?: number; height?: number };
  client: React.ReactElement<{ args?: Record<string, string> }>;
  minimized?: boolean;
};

const startupClients = [] as Client[];

function App() {
  return <Desktop clients={clients} startupClients={startupClients} />;
}

export default App;
