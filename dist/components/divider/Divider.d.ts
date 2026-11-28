import { Delegate } from '../../types/Delegate';
import { default as View } from '../view';
declare function Divider({ size, style, ...props }: Delegate<{
    size?: React.ComponentProps<typeof View<"div">>["padding"];
}, typeof View<"div">>): import('react').JSX.Element;
export default Divider;
