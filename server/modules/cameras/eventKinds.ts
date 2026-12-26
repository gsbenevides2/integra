/**
 * What makes a recording an event: a person, a vehicle or an animal among the
 * COCO labels the detector found. Imported by the server and the dashboard.
 */
const KINDS: [name: string, labels: string[]][] = [
  ["Pessoa", ["person"]],
  ["Veículo", ["bicycle", "car", "motorcycle", "bus", "truck"]],
  ["Animal", ["bird", "cat", "dog", "horse", "sheep", "cow", "bear"]],
];

export const EVENT_LABELS = KINDS.flatMap(([, labels]) => labels);

/** "Pessoa, Animal" for ["dog", "person", "bench"]. */
export const eventName = (labels: string[]) =>
  KINDS.filter(([, kind]) => kind.some((label) => labels.includes(label)))
    .map(([name]) => name)
    .join(", ");
