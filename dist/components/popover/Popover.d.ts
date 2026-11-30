import { default as React } from 'react';
import { Delegate } from '../../types/Delegate';
import { default as View } from '../view';
declare function Popover({ ref, content, isVisible, anchor, offsetTop, noPortal, children, style, onSelect, ...props }: Delegate<{
    content: React.ReactNode;
    isVisible: boolean;
    anchor?: "bottom left" | "bottom right" | "top right";
    offsetTop?: number;
    noPortal?: boolean;
    children: React.ReactElement<{
        ref: React.RefObject<HTMLDivElement | null>;
        opacityOnPress?: boolean;
    }> | boolean;
}, typeof View<"div">>): React.JSX.Element;
export default Popover;
