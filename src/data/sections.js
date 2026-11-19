export const SECTIONS = [
  { id: "home", label: "Overview", nav: "Overview" },
  { id: "classes", label: "Classes", nav: "1. Classes" },
  { id: "instances", label: "Instances", nav: "2. Instances" },
  { id: "methods", label: "Methods", nav: "3. Methods" },
  { id: "properties", label: "Properties", nav: "4. Properties" },
];

export const TOPIC_SECTIONS = SECTIONS.filter((s) => s.id !== "home");
