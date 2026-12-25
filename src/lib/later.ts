import { lazy, type ComponentType } from "react";

/** A part of the page that comes with its own file, only when it is needed. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const later = <T extends ComponentType<any>>(load: () => Promise<T>) => lazy(() => load().then((part) => ({ default: part })));
