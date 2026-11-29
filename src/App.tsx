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

const utilitiesMenuItems = [
  <Menu.Item title="Clock" value="clock" fontWeight="500" />,
  <Menu.Item title="Calendar" value="calendar" fontWeight="500" />,
  <Menu.Item title="Calculator" value="calculator" fontWeight="600" />,
  <Menu.Item title="Terminal" value="terminal" fontWeight="500" />,
  <Menu.Item title="Browser" value="browser" fontWeight="500" />,
  <Menu.Item title="Markdown" value="markdown" fontWeight="500" />,
  <Menu.Item title="Eyes" value="eyes" fontWeight="500" />,
  <Menu.Divider />,
  <Menu.Item title="Styleguide" value="styleguide" fontWeight="500" />,
];


const handleMenuSelect = (value?: string) => {
  window.postMessage({
    action: "START_CLIENT",
    client: value,
  })
}

const menuBar = [
  <Menu onItemSelect={handleMenuSelect} items={utilitiesMenuItems}>
    <Menu.Item title="Utilities" padding="8px" fontWeight="500" />
  </Menu>,
]

function App() {
  return <Desktop clients={clients} menuBar={menuBar} startupClients={startupClients} />;
}

export default App;
