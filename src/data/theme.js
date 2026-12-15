export const groupTheme = {
  "support-group": { title: "Support & Service", chip: "Support", accent: "#3E6A8A" },
  "sysadmin-group": { title: "Sistem & Server", chip: "Sistem", accent: "#A4552F" },
  "network-group": { title: "Jaringan & Infrastruktur", chip: "Jaringan", accent: "#8A6A12" },
  "cybersecurity-group": { title: "Keamanan Siber", chip: "Keamanan", accent: "#9B3B3B" },
  "software-dev-group": { title: "Pengembangan Software", chip: "Software", accent: "#2F7A78" },
  "devops-group": { title: "DevOps & Cloud", chip: "DevOps", accent: "#667A22" },
  "data-analytics-group": { title: "Data & Analitik", chip: "Data", accent: "#2F6B4A" },
  "design-product-group": { title: "Desain & Produk", chip: "Desain", accent: "#8A4A78" },
  "management-lead-group": { title: "Manajemen IT", chip: "Manajemen", accent: "#6A5A48" },
};

export const fallbackTheme = { title: "", chip: "", accent: "#1F3D36" };

export function getTheme(groupId) {
  return groupTheme[groupId] || fallbackTheme;
}
