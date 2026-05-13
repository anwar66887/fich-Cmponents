/**
 * FichYa — UI Components Barrel Export
 *
 * Punto de entrada único para todos los componentes atómicos de UI.
 *
 * Uso en cualquier pantalla:
 *   import { Heading1, FormInput, SecondaryButton, Badge } from '@/components/ui';
 *
 * ✅ Nunca importar desde los archivos individuales directamente.
 */

// ---------------------------------------------------------------------------
// Base (no usar directamente en pantallas)
// ---------------------------------------------------------------------------
export { AppText } from './AppText';

// ---------------------------------------------------------------------------
// Typography — texto puro
// ---------------------------------------------------------------------------
export {
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Body,
  BodyBold,
  BodySmall,
  Label,
  Caption,
  ButtonLabel,
  OTPCode,
  Typography,
} from './Typography';

// ---------------------------------------------------------------------------
// Botones
// ---------------------------------------------------------------------------
export { PrimaryButton }   from './PrimaryButton';
export { SecondaryButton } from './SecondaryButton';

// ---------------------------------------------------------------------------
// Inputs
// ---------------------------------------------------------------------------
export { FormInput } from './FormInput';

// ---------------------------------------------------------------------------
// Interactivos
// ---------------------------------------------------------------------------
export { Link } from './Link';

// ---------------------------------------------------------------------------
// Feedback visual
// ---------------------------------------------------------------------------
export { Badge } from './Badge';