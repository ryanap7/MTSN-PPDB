import React, { useState } from "react";
import Select from "../common/Select";

interface Tab {
  label: string;
  value: string;
}

interface TabsProps {
  tabs: Tab[];
  content: { [key: string]: React.ReactNode };
  defaultTab?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, content, defaultTab }) => {
  const [activeTab, setActiveTab] = useState<string>(
    defaultTab || tabs[0]?.value || ""
  );

  return (
    <div className="space-y-4">
      {/* MOBILE: Select Dropdown */}
      <div className="md:hidden">
        <Select
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value)}
          options={tabs}
        />
      </div>

      {/* TABLET & DESKTOP: Horizontal Scroll Tabs */}
      <div className="hidden md:block">
        <div className="border-b border-gray-200">
          <nav className="flex flex-wrap gap-x-4 gap-y-2 border-b border-gray-200">
            {tabs.map((tab) => {
              const isActive = tab.value === activeTab;
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    isActive
                      ? "border-purple-500 text-purple-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="pt-4">{content[activeTab]}</div>
    </div>
  );
};

export default Tabs;
