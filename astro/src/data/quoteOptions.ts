// Only these public product codes travel in links. Drawings and project details stay in the form.
export const quoteOptions = {
  jst: [
    { id: 'jst-ph', name: 'PH', pitch: '2.0 mm', check: 'Do you need loose pre-crimped leads or a populated PH housing?' },
    { id: 'jst-xh', name: 'XH', pitch: '2.5 mm', check: 'Identify the mating header and show the wire exit direction.' },
    { id: 'jst-eh', name: 'EH', pitch: '2.5 mm', check: 'Include the housing number. EH and XH share a pitch.' },
    { id: 'jst-sh', name: 'SH', pitch: '1.0 mm', check: 'Mark pin 1 on a close-up photo or drawing of the mating face.' },
    { id: 'jst-gh', name: 'GH', pitch: '1.25 mm', check: 'Show the latch orientation and the space for cable routing.' },
    { id: 'jst-vh', name: 'VH', pitch: '3.96 mm', check: 'Specify the wire size and the load on each populated circuit.' },
  ],
  molex: [
    { id: 'molex-kk', name: 'KK 254', pitch: '2.54 mm', check: 'Give the header part number, position count and keying.' },
    { id: 'molex-micro-fit', name: 'Micro-Fit 3.0', pitch: '3.0 mm', check: 'Identify both mating parts, row count and latch orientation.' },
    { id: 'molex-mini-fit', name: 'Mini-Fit Jr.', pitch: '4.2 mm', check: 'Mark occupied cavities and specify wire size for each circuit.' },
    { id: 'molex-picoblade', name: 'PicoBlade', pitch: '1.25 mm', check: 'Show pin 1, the board header and the cable exit direction.' },
    { id: 'molex-micro-clasp', name: 'MicroClasp', pitch: '2.00 mm', check: 'Supply the housing code and a view of the locking feature.' },
    { id: 'molex-sabre', name: 'Sabre', pitch: '7.50 mm', check: 'Give the terminal number and conductor and insulation sizes.' },
  ],
  leads: [
    { id: 'single', name: 'Single-end crimp', pitch: 'One terminal', check: 'Specify the terminal at end A and the cut, strip or tin requirement at end B.' },
    { id: 'dual', name: 'Dual-end crimp', pitch: 'Two terminals', check: 'List each terminal separately, even when both contacts look alike.' },
    { id: 'housed', name: 'Populated housing', pitch: 'Leads inserted', check: 'Add the housing number, pin map and a marked view of pin 1.' },
  ],
};
