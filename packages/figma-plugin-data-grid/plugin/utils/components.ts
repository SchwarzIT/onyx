/**
 * Sets a variant property to the first available option that starts with the given prefix.
 * Useful because the variant options are named slightly differently across the library components
 * (e.g. "grid strokes" for the "HeaderCell" vs. "grid stroke" for the "TextCell").
 */
export function setVariantByPrefix(
  instance: InstanceNode,
  componentSet: ComponentSetNode,
  propertyName: string,
  prefix: string,
) {
  const options = componentSet.componentPropertyDefinitions[propertyName]?.variantOptions ?? [];
  const option = options.find((option) => option.startsWith(prefix));
  if (option && option !== instance.componentProperties[propertyName]?.value) {
    instance.setProperties({ [propertyName]: option });
  }
}

/**
 * Sets a (non-variant) component property by its name. Figma appends a unique ID to these property
 * names (e.g. "text#2269:3") which differs between components.
 */
export function setPropertyByName(
  instance: InstanceNode,
  name: string,
  type: ComponentPropertyType,
  value: string | boolean,
) {
  const key = Object.keys(instance.componentProperties).find((key) => {
    return key.split("#")[0] === name && instance.componentProperties[key].type === type;
  });
  if (!key) throw new Error(`Component "${instance.name}" has no ${type} property "${name}"`);
  instance.setProperties({ [key]: value });
}
