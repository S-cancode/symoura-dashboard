"use client";

interface SettingsSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const sections = [
  { id: "general", label: "General", icon: "⚙️" },
  { id: "automation", label: "Automation Rules", icon: "🤖" },
  { id: "validation", label: "Validation Thresholds", icon: "✓" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "integrations", label: "Integrations", icon: "🔗" },
  { id: "users", label: "User Management", icon: "👥" },
];

export function SettingsSidebar({
  activeSection,
  onSectionChange,
}: SettingsSidebarProps) {
  return (
    <nav className="space-y-1">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => onSectionChange(section.id)}
          className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
            activeSection === section.id
              ? "bg-[#1A3D5C]/10 text-[#1A3D5C]"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <span className="mr-2">{section.icon}</span>
          {section.label}
        </button>
      ))}
    </nav>
  );
}
