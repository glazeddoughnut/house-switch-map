export const breakers = [
  // Top rows
  { slots: [1], position: "full", amps: 20, label: "Garage receptacles", notes: "", verified: false, circuits: [] },
  { slots: [2], position: "full", amps: 20, label: "Bathroom receptacles", notes: "", verified: false, circuits: [] },

  { slots: [3, 5], position: "full", amps: 30, label: "Dryer", notes: "", verified: false, circuits: [] },
  { slots: [4, 6], position: "full", amps: 15, label: "Well", notes: "", verified: false, circuits: [] },

  { slots: [7, 9], position: "full", amps: 50, label: "Range", notes: "", verified: false, circuits: [] },
  { slots: [8, 10], position: "full", amps: 30, label: "Air conditioner", notes: "", verified: false, circuits: [] },

  { slots: [11, 13], position: "full", amps: 30, label: "Hot water heater", notes: "", verified: false, circuits: [] },
  { slots: [12], position: "top", amps: 15, label: "Crawl space", notes: "", verified: false, circuits: [] },
  { slots: [12], position: "bottom", amps: 15, label: "Furnace", notes: "", verified: false, circuits: [] },

  { slots: [14], position: "full", amps: 20, label: "Softener + outlet by panel", notes: "", verified: false, circuits: [] },

  { slots: [15], position: "full", amps: 20, label: "Dinette room outlets", notes: "", verified: false, circuits: [] },
  { slots: [16], position: "full", amps: 20, label: "Washer outlet", notes: "", verified: false, circuits: [] },

  { slots: [17], position: "full", amps: 20, label: "Shop outlets/Garage Attic lights", notes: "", verified: false, circuits: [] },
  { slots: [18], position: "full", amps: 20, label: "Kitchen lights", notes: "", verified: false, circuits: [] },

  { slots: [19], position: "full", amps: 20, label: "Kitchen appliance circuit", notes: "", verified: false, circuits: [] },
  { slots: [20], position: "full", amps: 15, label: "Downstairs bedroom + bath", notes: "", verified: false, circuits: [] },

  { slots: [21], position: "full", amps: 20, label: "Garage + shop lights", notes: "", verified: false, circuits: [] },
  { slots: [22], position: "top", amps: 20, label: "Kitchen appliance", notes: "", verified: false, circuits: [] },
  { slots: [22], position: "bottom", amps: 20, label: "Kitchen appliance", notes: "", verified: false, circuits: [] },

  { slots: [23], position: "full", amps: 20, label: "Bath heat + vents", notes: "", verified: false, circuits: ["upstairs-bath-heat-lamp"] },
  { slots: [24, 26], position: "full", amps: 20, label: "Kitchen appliances and Upstairs outlets", notes: "", verified: false, circuits: [] },

  { slots: [25], position: "full", amps: 20, label: "Shop outlets", notes: "", verified: false, circuits: [] },

  { slots: [27], position: "full", amps: 20, label: "Kitchen island outlet", notes: "", verified: false, circuits: [] },
  { slots: [28], position: "full", amps: 15, label: "Upstairs outlets", notes: "", verified: false, circuits: [] },

  { slots: [29], position: "full", amps: 20, label: "", notes: "", verified: false, circuits: [] },
  { slots: [30], position: "full", amps: 15, label: "Master bedroom", notes: "", verified: false, circuits: ["upstairs-vanity-light","upstairs-overhead-light"] },

  { slots: [31], position: "top", amps: 15, label: "Garage light fan", notes: "", verified: false, circuits: [] },
  { slots: [31], position: "bottom", amps: 15, label: "Smoke detectors", notes: "", verified: false, circuits: [] },
  { slots: [32], position: "top", amps: 20, label: "Refrigerator", notes: "", verified: false, circuits: [] },
  { slots: [32], position: "bottom", amps: 20, label: "Laundry", notes: "", verified: false, circuits: [] },

  { slots: [33, 35], position: "full", amps: 50, label: "Outside Shed", notes: "", verified: false, circuits: [] },
  { slots: [34], position: "full", amps: 15, label: "Living room", notes: "", verified: false, circuits: [] },

  { slots: [36], position: "full", amps: 15, label: "Hot tub room", notes: "", verified: false, circuits: ["master-bedroom-can-lights","master-bedroom-ceiling-fan-light","master-bedroom-ceiling-fan-motor","master-bedroom-bathroom-overhead-outlet","master-bath-fan","master-bath-vanity-light","master-bath-shower-light","master-bedroom-flood-light","master-bedroom-soffet-outlet"] },

  { slots: [37, 39], position: "full", amps: 50, label: "Hot tub", notes: "", verified: false, circuits: [] },
  { slots: [38, 40], position: "full", amps: 50, label: "EV charger", notes: "Professionally installed", verified: true, circuits: ["ev-charger"] },
];