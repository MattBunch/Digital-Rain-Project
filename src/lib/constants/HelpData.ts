export interface HelpItem {
  key: string;
  description: string;
}

export interface HelpGroup {
  title: string;
  items: HelpItem[];
}

export const helpGroups: HelpGroup[] = [
  {
    title: 'CONTROLS',
    items: [
      { key: 'Arrows', description: 'Cardinal directions / Move box' },
      { key: 'Y/U/B/N', description: 'Diagonal directions' },
      { key: 'Space', description: 'Pause or resume' },
      { key: 'C', description: 'Clear screen' },
      { key: 'D', description: 'Toggle disco' },
      { key: 'W/S', description: 'Font size' },
      { key: 'X', description: 'Toggle wave distortion' },
      { key: 'Q/A', description: 'String length' },
      { key: 'R', description: 'Toggle rapid word change' },
      { key: 'M', description: 'Switch mode' },
      { key: 'F', description: 'Toggle FPS counter' },
      { key: 'G', description: 'Cycle mouse field' },
      { key: 'T', description: "Toggle 'All 4 Directions' mode" },
      { key: 'Shift+T', description: "Toggle 'All 8 Directions' mode" },
      { key: 'PgUp/Dn', description: 'Change speed' },
      { key: '1-8', description: 'Change color' },
      { key: 'Esc', description: 'Return to menu (also Enter)' },
    ],
  },
  {
    title: 'MOBILE CONTROLS',
    items: [
      { key: 'Swipe', description: 'Change rain direction / Move box' },
      { key: 'Menu', description: 'Return to settings' },
      { key: 'Hide/Show', description: 'Toggle the control panel' },
      { key: 'Pause or resume', description: 'Pause or play animation' },
      { key: 'Clear', description: 'Clear screen' },
      { key: 'Disco', description: 'Toggle disco' },
      { key: 'Mode', description: 'Switch mode' },
      { key: 'Speed', description: 'Adjust speed' },
      { key: 'Font', description: 'Adjust font size' },
      { key: 'D-pad', description: 'Direction controls' },
    ],
  },
];
