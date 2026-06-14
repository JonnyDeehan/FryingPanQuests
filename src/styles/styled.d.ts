import 'styled-components';
import type { AppTheme } from './theme';

declare module 'styled-components' {
  // Inherit the shape of our theme object so styled components get
  // typed access to props.theme.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends AppTheme {}
}
