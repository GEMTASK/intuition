import React, { useEffect, useState } from "react";
import { CalculatorIcon, CalendarIcon, CircleQuestionMarkIcon, ClockIcon, EyeIcon, GlobeIcon, Minimize2Icon, PaletteIcon, PenIcon, TerminalIcon } from "lucide-react";

import View from "../view";
import Icon from "../icon";
import Button from "../button";
import Menu from "../menu";
import Window from "../window";

import wallpaperImage from "../../assets/wallpaper.jpg";

type Client = {
  icon?: React.ComponentProps<typeof Icon>["icon"];
  title: string;
  position?: { x: number; y: number };
  size: { width?: number; height?: number };
  client: React.ReactElement<{ args?: Record<string, string> }>;
  minimized?: boolean;
};

const desktopMenuItems = [
  <Menu.Item icon={CircleQuestionMarkIcon} title="About Desktop" value="about" fontWeight="500" />
];

function startClient(clients: Record<string, Client>, clientName: string, args?: Record<string, string>) {
  const client = clients[clientName];

  if (client) {
    return {
      ...client,
      client: React.cloneElement(client.client, {
        args,
      }),
    };
  }

  throw new Error("Client does not exist");
}

const utilitiesMenuItems = [
  <Menu.Item icon={ClockIcon} title="Clock" value="clock" fontWeight="500" />,
  <Menu.Item icon={CalendarIcon} title="Calendar" value="calendar" fontWeight="500" />,
  <Menu.Item icon={CalculatorIcon} title="Calculator" value="calculator" fontWeight="600" />,
  // <Menu.Item icon={TerminalIcon} title="Terminal" value="terminal" fontWeight="500" />,
  <Menu.Item icon={GlobeIcon} title="Browser" value="browser" fontWeight="500" />,
  <Menu.Item icon={PenIcon} title="Markdown" value="markdown" fontWeight="500" />,
  <Menu.Item icon={EyeIcon} title="Eyes" value="eyes" fontWeight="500" />,
  <Menu.Divider />,
  <Menu.Item icon={PaletteIcon} title="Styleguide" value="styleguide" fontWeight="500" />,
];

//
// Desktop
//

function Desktop({
  clients, menuBar, startupClients
}: {
  clients: Record<string, Client>; menuBar?: React.ReactElement<typeof Menu>[]; startupClients?: Client[]
}) {
  const [windows, setWindows] = useState(
    location.pathname !== "/" || !startupClients
      ? []
      : startupClients.map((client) => ({
        id: crypto.randomUUID(),
        ...client,
      })),
  );
  const [orderedWindowIds, setOrderedWindowIds] = useState<string[]>(windows.map((window) => window.id));

  const addWindow = (client: Client) => {
    const id = crypto.randomUUID();

    setWindows((windows) => [...windows, { id, ...client }]);

    setOrderedWindowIds((orderedWindowIds) => [...orderedWindowIds, id]);
  };

  //

  const handleMenuSelect = (value?: string) => {
    if (typeof value !== "string") {
      return;
    }

    const client = startClient(clients, value);

    if (client) {
      addWindow(client);
    }
  };

  //

  const handleWindowUpdate = (id: string, x: number, y: number) => {
    setWindows((windows) =>
      windows.map((window) =>
        window.id !== id
          ? window
          : {
            ...window,
            position: { x, y },
          },
      ),
    );
  };

  const handleWindowFocus = (id: string) => {
    setOrderedWindowIds((orderedWindowIds) =>
      orderedWindowIds.at(-1) === id
        ? orderedWindowIds
        : [...orderedWindowIds.filter((windowId) => windowId !== id), id],
    );
  };

  const handleWindowSendToBack = (id: string) => {
    setOrderedWindowIds((orderedWindowIds) => [id, ...orderedWindowIds.filter((windowId) => windowId !== id)]);
  };

  const handleWindowRequestClose = (id: string) => {
    setWindows((windows) => windows.filter((window) => window.id !== id));
    setOrderedWindowIds((windowIds) => windowIds.filter((windowId) => windowId !== id));
  };

  const handleWindowRequestMinimize = (id: string) => {
    setWindows((windows) =>
      windows.map((window) =>
        window.id !== id
          ? window
          : {
            ...window,
            minimized: true,
          },
      ),
    );
  };

  const handleWindowWindowSelect = (id: string) => {
    setWindows((windows) =>
      windows.map((window) =>
        window.id !== id
          ? window
          : {
            ...window,
            minimized: false,
          },
      ),
    );
    setOrderedWindowIds((orderedWindowIds) => [...orderedWindowIds.filter((windowId) => windowId !== id), id]);
  };

  const handleWindowLayout = (id: string, element: HTMLElement) => {
    setWindows((windows) =>
      windows.map((window) =>
        window.id !== id || window.position
          ? window
          : {
            ...window,
            position: {
              x: (document.body.offsetWidth - element.offsetWidth - 240) / 2,
              y: (document.body.offsetHeight - element.offsetHeight - 32) / 2,
            },
          },
      ),
    );
  };

  //

  useEffect(() => {
    const handleWindowMessage = (event: MessageEvent) => {
      if (event.data.action === "START_CLIENT") {
        const client = startClient(clients, event.data.client, event.data.args);

        if (client) {
          addWindow(client);
        }
      } else if (event.data.action === "WINDOW_TO_FRONT") {
        const iframes = Array.from(document.querySelectorAll("iframe"));

        const sourceIFrame = iframes.find((iframe) => iframe.contentWindow === event.source);
        const windowId = sourceIFrame?.closest("#window")?.getAttribute("data-window-id");

        if (windowId) {
          handleWindowFocus(windowId);
        }
      }
    };

    window.addEventListener("message", handleWindowMessage);

    setTimeout(() => {
      const clientName = location.pathname.slice(1).split("/").at(-1);

      if (clientName) {
        const args = new URLSearchParams(window.location.search);
        const argsObject = Object.fromEntries(args.entries());

        const client = startClient(clients, clientName, argsObject);

        if (client) {
          addWindow(client);
        }
      }
    });

    return () => {
      window.removeEventListener("message", handleWindowMessage);
    };
  }, [clients]);

  return (
    <View id="window" style={{ height: "100vh", overflow: "hidden" }}>
      <View id="overlay" absolute style={{ zIndex: 1000, inset: 0, pointerEvents: "none" }} />
      <View horizontal shadow padding="0px 8px" fillColor="content" style={{ zIndex: 2, minHeight: 32 }}>
        <Menu onItemSelect={handleMenuSelect} items={desktopMenuItems}>
          <Menu.Item title="Desktop" padding="8px" fontWeight="700" />
        </Menu>
        <Menu onItemSelect={handleMenuSelect} items={utilitiesMenuItems}>
          <Menu.Item title="Utilities" padding="8px" fontWeight="500" />
        </Menu>
        {menuBar?.map((menu, index) => React.cloneElement(menu, {
          key: index,
        }))}
      </View>
      <View flex fillColor="panel" style={{ background: `url('${wallpaperImage}') center center / cover` }}>
        <View
          absolute
          style={{
            top: 0,
            right: 0,
            bottom: 0,
            width: 240,
            padding: 15,
            background: "hsla(0, 0%, 100%, 0.2)",
            backdropFilter: "blur(10px)",
            boxShadow: "rgba(0, 0, 0, 0.1) 0px 0px 16px",
          }}
        >
          <View padding="8px 0px" fillColor="content" cornerRadius="2px">
            {windows.map((window) => (
              <Button
                hover
                key={window.id}
                selected={window.id === orderedWindowIds.at(-1)}
                icon={window.icon}
                rightIcon={window.minimized ? Minimize2Icon : undefined}
                align="middle left"
                cornerRadius="0px"
                onClick={() => handleWindowWindowSelect(window.id)}
              >
                {window.title}
              </Button>
            ))}
          </View>
        </View>
        {windows.map(({ id, title, position, size, client, minimized }) => (
          <Window
            key={id}
            id={id}
            title={title}
            position={position}
            size={size}
            order={orderedWindowIds.indexOf(id)}
            minimized={!!minimized}
            onUpdate={handleWindowUpdate}
            onFocus={handleWindowFocus}
            onSendToBack={handleWindowSendToBack}
            onRequestClose={handleWindowRequestClose}
            onRequestMinimize={handleWindowRequestMinimize}
            onLayout={handleWindowLayout}
          >
            {client}
          </Window>
        ))}
      </View>
    </View>
  );
}

export default Desktop;
