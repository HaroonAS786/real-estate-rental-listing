import { db } from "../data/store";

export const listPropertyTypes = () =>
  [...db.propertyTypes.values()].sort((a, b) => a.name.localeCompare(b.name));
