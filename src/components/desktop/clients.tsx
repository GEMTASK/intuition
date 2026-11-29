import React from "react";
import {
  CalculatorIcon,
  CalendarIcon,
  CircleQuestionMarkIcon,
  ClockIcon,
  EyeIcon,
  GlobeIcon,
  PaletteIcon,
  PenIcon,
} from "lucide-react";

import { View, Icon } from "..";

import About from "./clients/about";
import AnalogClock from "./clients/clock";
import Calendar from "./clients/calendar";
import Calculator from "./clients/calculator";
import Explorer from "./clients/explorer";
import Browser from "./clients/browser";
import Markdown from "./clients/markdown";
import Eyes from "./clients/eyes";
import Terminal from "./clients/terminal";
import Styleguide from "./clients/styleguide";

type Client = {
  icon?: React.ComponentProps<typeof Icon>["icon"];
  title: string;
  position?: { x: number; y: number };
  size: { width?: number; height?: number };
  client: React.ReactElement<{ args?: Record<string, string> }>;
  minimized?: boolean;
};

const clients: Record<string, Client> = {
  about: {
    icon: CircleQuestionMarkIcon,
    title: "About",
    size: { width: 500, height: 255 },
    client: <About />,
  },
  calendar: {
    icon: CalendarIcon,
    title: "Calendar",
    size: { width: 360, height: 330 },
    client: <Calendar />,
  },
  clock: {
    icon: ClockIcon,
    title: "Clock",
    size: { width: 300, height: 330 },
    client: <AnalogClock />,
  },
  calculator: {
    icon: CalculatorIcon,
    title: "Calculator",
    size: { width: 255, height: 330 },
    client: <Calculator />,
  },
  // terminal: {
  //   icon: TerminalIcon,
  //   title: "Terminal",
  //   size: { width: 700, height: 525 },
  //   client: <Terminal />,
  // },
  // "s3-explorer": {
  //   icon: FolderIcon,
  //   title: "Explorer",
  //   size: { width: 675, height: 525 },
  //   client: <Explorer />,
  // },
  eyes: {
    icon: EyeIcon,
    title: "Eyes",
    size: { width: 255, height: 165 },
    client: <Eyes />,
  },
  styleguide: {
    icon: PaletteIcon,
    title: "Styleguide",
    size: { width: 645, height: undefined },
    client: <Styleguide />,
  },
  markdown: {
    icon: PenIcon,
    title: "Markdown",
    size: { width: 800, height: 900 },
    client: <Markdown />,
  },
  browser: {
    icon: GlobeIcon,
    title: "Browser",
    size: { width: 1500, height: 1100 },
    client: <Browser />,
  },
} as const;

export default clients;
