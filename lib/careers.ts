/** An open role. The list is empty until there is one to fill. */
export interface OpenPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  applyHref: string;
}

export const openPositions: OpenPosition[] = [];
