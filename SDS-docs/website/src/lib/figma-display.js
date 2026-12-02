import registry from '../data/figma-identifiers.generated.json';
import commentScopes from '../data/figma-code-comments.generated.json';
import { createFigmaPresentation } from './figma-presentation';
export const figmaDisplay = createFigmaPresentation(registry, commentScopes);
export { propertyLabel } from './figma-presentation';
