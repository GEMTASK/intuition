import { default as React } from 'react';
import { default as Icon } from '../icon';
import { default as Menu } from '../menu';
type Client = {
    icon?: React.ComponentProps<typeof Icon>["icon"];
    title: string;
    position?: {
        x: number;
        y: number;
    };
    size: {
        width?: number;
        height?: number;
    };
    client: React.ReactElement<{
        args?: Record<string, string>;
    }>;
    minimized?: boolean;
};
declare function Desktop({ clients, menuBar, startupClients }: {
    clients: Record<string, Client>;
    menuBar?: React.ReactElement<typeof Menu>[];
    startupClients?: Client[];
}): React.JSX.Element;
export default Desktop;
